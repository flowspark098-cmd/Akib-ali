import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import fs from 'node:fs';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

let sharedAiClient: GoogleGenAI | null = null;
let sharedAiKey = '';

function getSharedAiClient(apiKey: string): GoogleGenAI {
  if (!sharedAiClient || sharedAiKey !== apiKey) {
    sharedAiKey = apiKey;
    sharedAiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return sharedAiClient;
}

export function createApiApp() {
  const app = express();
  app.use(express.json({ limit: '15mb' }));
  app.use((err: any, _req: express.Request, res: express.Response, next: express.NextFunction) => {
    if (err && (err.type === 'entity.too.large' || err.status === 413)) {
      return res.status(413).json({
        error: 'ফাইল বা তথ্যের সাইজ অনেক বড়। অনুগ্রহ করে ছোট ছবি ব্যবহার করুন।',
      });
    }
    return next(err);
  });

  const cleanEnvVal = (value?: string): string => {
    if (!value) return '';
    const trimmed = value.trim();
    if (
      (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
      (trimmed.startsWith("'") && trimmed.endsWith("'"))
    ) {
      return trimmed.slice(1, -1).trim();
    }
    return trimmed;
  };

  const getOwnerEmail = (): string =>
    (cleanEnvVal(process.env.OWNER_ADMIN_EMAIL) || 'akibali1361@gmail.com').toLowerCase();

  const getSupabasePublicCreds = () => {
    let url = cleanEnvVal(
      process.env.VITE_SUPABASE_URL ||
        process.env.SUPABASE_URL ||
        process.env.NEXT_PUBLIC_SUPABASE_URL
    ).replace(/\/+$/, '');
    if (url && !url.startsWith('https://') && !url.startsWith('http://') && url.includes('.supabase.co')) {
      url = `https://${url}`;
    }
    const validUrl = url.startsWith('https://') || url.startsWith('http://') ? url : '';
    const rawKey = cleanEnvVal(
      process.env.VITE_SUPABASE_ANON_KEY ||
        process.env.SUPABASE_ANON_KEY ||
        process.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
        process.env.SUPABASE_PUBLISHABLE_KEY ||
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
    );
    const anonKey = rawKey.startsWith('sb_secret_') ? '' : rawKey;
    return { url: validUrl, anonKey };
  };

  const verifyOwnerRequest = async (
    req: express.Request
  ): Promise<{ ok: true; email: string } | { ok: false; status: number; error: string }> => {
    const authHeader = req.headers.authorization;
    const token =
      typeof authHeader === 'string' && authHeader.toLowerCase().startsWith('bearer ')
        ? authHeader.slice(7).trim()
        : '';

    if (!token) {
      return { ok: false, status: 401, error: 'অ্যাডমিন অ্যাক্সেসের জন্য লগইন করুন।' };
    }

    const { url, anonKey } = getSupabasePublicCreds();
    if (!url || !anonKey) {
      return { ok: false, status: 503, error: 'সার্ভার অথেনটিকেশন কনফিগার করা হয়নি।' };
    }

    try {
      const resp = await fetch(`${url}/auth/v1/user`, {
        headers: {
          Authorization: `Bearer ${token}`,
          apikey: anonKey,
        },
      });
      if (!resp.ok) {
        return { ok: false, status: 401, error: 'সেশন মেয়াদোত্তীর্ণ। আবার লগইন করুন।' };
      }
      const user = (await resp.json()) as { email?: string };
      const email = (user.email || '').trim().toLowerCase();
      if (!email || email !== getOwnerEmail()) {
        return { ok: false, status: 403, error: 'এই অ্যাক্সেসটি শুধুমাত্র অ্যাডমিনের জন্য।' };
      }
      return { ok: true, email };
    } catch {
      return { ok: false, status: 502, error: 'লগইন যাচাই করতে সমস্যা হয়েছে।' };
    }
  };

  app.post('/api/ai-landing-helper', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      return res.status(503).json({
        error:
          'AI সহায়তার জন্য GEMINI_API_KEY পাওয়া যায়নি। দয়া করে Settings > Secrets প্যানেলে API Key যুক্ত করুন।',
      });
    }

    const { productTitle, productCategory, brandName, promptNote, templateName } = req.body ?? {};
    const cleanTitle = typeof productTitle === 'string' ? productTitle.trim() : '';
    const cleanNote = typeof promptNote === 'string' ? promptNote.trim() : '';

    if (!cleanTitle && !cleanNote) {
      return res.status(400).json({
        error: 'দয়া করে আগে পণ্যের নাম অথবা পণ্য সম্পর্কে সংক্ষিপ্ত তথ্য লিখুন।',
      });
    }

    try {
      const ai = getSharedAiClient(apiKey);

      const userContext = [
        cleanTitle ? `পণ্যের নাম: ${cleanTitle}` : '',
        productCategory ? `ক্যাটাগরি: ${String(productCategory).trim()}` : '',
        brandName ? `ব্র্যান্ড: ${String(brandName).trim()}` : '',
        templateName ? `স্টাইল: ${String(templateName).trim()}` : '',
        cleanNote ? `তথ্য: ${cleanNote}` : '',
      ]
        .filter(Boolean)
        .join(' | ');

      const landingSchema = {
        type: 'object',
        properties: {
          productTitle: {
            type: 'string',
            description: 'Compelling Bengali product headline (3-6 words).',
          },
          productCategory: {
            type: 'string',
            description: 'Short Bengali category (2-3 words).',
          },
          heroBadgeTag: {
            type: 'string',
            description: 'Short Bengali trust badge (3-5 words).',
          },
          unitLabel: {
            type: 'string',
            description: 'Unit like পিস, কেজি, বোতল, or সেট.',
          },
          ctaButtonText: {
            type: 'string',
            description: 'Bengali CTA button (2-3 words).',
          },
          benefitsHeading: {
            type: 'string',
            description: 'Short Bengali heading for benefits.',
          },
          benefitsIntroText: {
            type: 'string',
            description: '1-2 crisp Bengali sentences (18-30 words).',
          },
          keyBenefits: {
            type: 'array',
            items: { type: 'string' },
            description: '4 concise Bengali bullets as "শিরোনাম: ১ লাইনের ব্যাখ্যা".',
          },
          whyChooseHeading: {
            type: 'string',
            description: 'Short Bengali trust heading.',
          },
          whyChoosePoints: {
            type: 'array',
            items: { type: 'string' },
            description: '4 short Bengali trust points (COD, authenticity, delivery, return).',
          },
          packageSummaryText: {
            type: 'string',
            description: 'Single short Bengali summary line without fake prices.',
          },
          checkoutHeading: {
            type: 'string',
            description: 'Short Bengali checkout heading.',
          },
          imageKeywords: {
            type: 'string',
            description: '2-3 English stock photo keywords for this exact physical product.',
          },
        },
        required: [
          'productTitle',
          'productCategory',
          'heroBadgeTag',
          'unitLabel',
          'ctaButtonText',
          'benefitsHeading',
          'benefitsIntroText',
          'keyBenefits',
          'whyChooseHeading',
          'whyChoosePoints',
          'checkoutHeading',
          'imageKeywords',
        ],
      };

      const systemInstruction =
        'You are a fast Bangladeshi e-commerce copywriter. Write warm, high-converting Bengali product landing page copy quickly and concisely. Return strictly valid JSON matching the schema. Keep every field crisp: benefitsIntroText 1-2 short sentences (18-30 words), keyBenefits exactly 4 bullets ("শিরোনাম: ১ লাইনের ব্যাখ্যা"), whyChoosePoints exactly 4 short lines, and imageKeywords 2-3 English stock photo words.';

      const modelsToTry = ['gemini-3.5-flash-lite', 'gemini-helium'];
      let outputText = '';
      let lastError: unknown = null;

      for (let attempt = 0; attempt < modelsToTry.length; attempt++) {
        try {
          const interaction = await ai.interactions.create({
            model: modelsToTry[attempt],
            input: `নিচের পণ্যের জন্য দ্রুত বাংলা ল্যান্ডিং পেজ কন্টেন্ট JSON-এ লিখে দাও:\n${userContext}`,
            system_instruction: systemInstruction,
            generation_config: {
              thinking_level: 'minimal',
            },
            response_format: {
              type: 'text',
              mime_type: 'application/json',
              schema: landingSchema,
            },
            store: false,
          });
          outputText = (interaction.output_text || '').trim();
          if (outputText) break;
        } catch (err) {
          lastError = err;
          if (attempt === modelsToTry.length - 1) {
            throw err;
          }
        }
      }

      if (!outputText) {
        throw lastError || new Error('Empty response from Gemini');
      }

      const rawText = outputText
        .replace(/^```json\s*/i, '')
        .replace(/```$/i, '')
        .trim();
      const parsed = JSON.parse(rawText);
      return res.json({ data: parsed });
    } catch (err) {
      console.error('Gemini API error:', err);
      const rawMessage = err instanceof Error ? err.message : String(err);
      const isBusy =
        rawMessage.includes('503') ||
        rawMessage.includes('429') ||
        rawMessage.includes('UNAVAILABLE') ||
        rawMessage.includes('high demand');
      return res.status(isBusy ? 503 : 502).json({
        error: isBusy
          ? 'AI সার্ভারে এখন সাময়িক ব্যস্ততা রয়েছে। কয়েক সেকেন্ড পর আবার ক্লিক করুন।'
          : `AI কন্টেন্ট তৈরিতে সমস্যা হয়েছে: ${rawMessage}`,
      });
    }
  });

  app.post('/api/ai-section-helper', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      return res.status(503).json({
        error:
          'AI সহায়তার জন্য GEMINI_API_KEY পাওয়া যায়নি। দয়া করে Settings > Secrets প্যানেলে API Key যুক্ত করুন।',
      });
    }

    const { section, productTitle, productCategory, brandName, unitLabel, offerPrice, regularPrice } =
      req.body ?? {};

    if (!['reviews', 'packages', 'orderForm'].includes(section)) {
      return res.status(400).json({ error: 'সঠিক সেকশন নির্বাচন করুন।' });
    }

    const cleanTitle = typeof productTitle === 'string' && productTitle.trim() ? productTitle.trim() : 'প্রিমিয়াম পণ্য';
    const cleanCat = typeof productCategory === 'string' ? productCategory.trim() : '';
    const cleanBrand = typeof brandName === 'string' ? brandName.trim() : '';
    const cleanUnit = typeof unitLabel === 'string' && unitLabel.trim() ? unitLabel.trim() : 'পিস';
    const numOffer = Number(offerPrice) > 0 ? Number(offerPrice) : 990;
    const numReg = Number(regularPrice) > 0 ? Number(regularPrice) : Math.round(numOffer * 1.25);

    const context = [
      `পণ্য: ${cleanTitle}`,
      cleanCat ? `ক্যাটাগরি: ${cleanCat}` : '',
      cleanBrand ? `ব্র্যান্ড: ${cleanBrand}` : '',
      `একক: ${cleanUnit}`,
      `অফার দাম: ৳${numOffer}`,
      `রেগুলার দাম: ৳${numReg}`,
    ]
      .filter(Boolean)
      .join(' | ');

    let schema: Record<string, unknown>;
    let prompt: string;
    let systemInstruction: string;

    if (section === 'reviews') {
      systemInstruction =
        'You write authentic, natural Bangladeshi customer reviews in Bengali. Keep quotes warm, realistic, concise (1-2 short sentences each). Return strictly valid JSON.';
      prompt = `নিচের পণ্যের জন্য ১টি শিরোনাম ও ৪টি বাস্তবসম্মত বাংলাদেশি কাস্টমার রিভিউ JSON-এ লিখে দাও:\n${context}`;
      schema = {
        type: 'object',
        properties: {
          reviewsHeading: { type: 'string', description: 'Short Bengali section heading.' },
          reviews: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                name: { type: 'string', description: 'Realistic Bangladeshi name.' },
                city: { type: 'string', description: 'City name in Bengali (e.g. ঢাকা, চট্টগ্রাম, সিলেট, রাজশাহী).' },
                tag: { type: 'string', description: 'Short badge like ভেরিফায়েড ক্রেতা or ৫★ রেটিং.' },
                quote: { type: 'string', description: '1-2 short realistic Bengali sentences.' },
              },
              required: ['name', 'city', 'tag', 'quote'],
            },
          },
        },
        required: ['reviewsHeading', 'reviews'],
      };
    } else if (section === 'packages') {
      systemInstruction =
        'You design high-converting 3-tier Bangladeshi e-commerce combo packages in Bengali. Base prices realistically around the provided offerPrice and regularPrice (with small extra discount on 2x and 3x combos). Return strictly valid JSON.';
      prompt = `নিচের পণ্যের জন্য ১টি শিরোনাম ও ৩টি আকর্ষণীয় প্যাকেজ/কম্বো JSON-এ তৈরি করে দাও (১ ${cleanUnit}, ২ ${cleanUnit} জনপ্রিয় কম্বো, ৩ ${cleanUnit} ফ্যামিলি প্যাক):\n${context}`;
      schema = {
        type: 'object',
        properties: {
          packagesHeading: { type: 'string', description: 'Short Bengali section heading.' },
          packages: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                name: { type: 'string', description: 'Short Bengali package title.' },
                tag: { type: 'string', description: 'Short tag like রেগুলার অফার, সবচেয়ে জনপ্রিয়, সর্বোচ্চ সাশ্রয়ী.' },
                desc: { type: 'string', description: 'One concise Bengali line describing what is included.' },
                qty: { type: 'integer', description: 'Quantity (1, 2, or 3).' },
                price: { type: 'integer', description: 'Package offer price in BDT.' },
                oldPrice: { type: 'integer', description: 'Original regular price in BDT.' },
                popular: { type: 'boolean', description: 'True only for the recommended middle combo.' },
              },
              required: ['name', 'tag', 'desc', 'qty', 'price', 'oldPrice', 'popular'],
            },
          },
        },
        required: ['packagesHeading', 'packages'],
      };
    } else {
      systemInstruction =
        'You optimize Bangladeshi Cash-on-Delivery checkout order form copy in Bengali so buyers feel safe and complete orders quickly. Keep labels short and crisp. Return strictly valid JSON.';
      prompt = `নিচের পণ্যের জন্য কনভার্সন-ফ্রেন্ডলি বাংলা অর্ডার ফর্মের হেডিং, ব্যাজ, ফিল্ড লেবেল ও সাবমিট বাটন লেখা JSON-এ দাও:\n${context}`;
      schema = {
        type: 'object',
        properties: {
          checkoutHeading: { type: 'string', description: 'Short persuasive Bengali checkout heading.' },
          badgeText: { type: 'string', description: 'Short trust line like ক্যাশ অন ডেলিভারি · অগ্রিম টাকা লাগবে না.' },
          submitButtonText: { type: 'string', description: 'Short Bengali button text without price (e.g. অর্ডার কনফার্ম করুন).' },
          nameLabel: { type: 'string', description: 'Short label for customer name.' },
          phoneLabel: { type: 'string', description: 'Short label for mobile number.' },
          addressLabel: { type: 'string', description: 'Short label for delivery address.' },
          insideLabel: { type: 'string', description: 'Short label for inside Dhaka.' },
          outsideLabel: { type: 'string', description: 'Short label for outside Dhaka.' },
          noteLabel: { type: 'string', description: 'Short label for optional note/size/color field.' },
          showNoteField: { type: 'boolean', description: 'True if size, color, flavor, or delivery note helps buyers.' },
        },
        required: [
          'checkoutHeading',
          'badgeText',
          'submitButtonText',
          'nameLabel',
          'phoneLabel',
          'addressLabel',
          'insideLabel',
          'outsideLabel',
          'noteLabel',
          'showNoteField',
        ],
      };
    }

    try {
      const ai = getSharedAiClient(apiKey);
      const modelsToTry = ['gemini-3.5-flash-lite', 'gemini-helium'];
      let outputText = '';
      let lastError: unknown = null;

      for (let attempt = 0; attempt < modelsToTry.length; attempt++) {
        try {
          const interaction = await ai.interactions.create({
            model: modelsToTry[attempt],
            input: prompt,
            system_instruction: systemInstruction,
            generation_config: { thinking_level: 'minimal' },
            response_format: {
              type: 'text',
              mime_type: 'application/json',
              schema,
            },
            store: false,
          });
          outputText = (interaction.output_text || '').trim();
          if (outputText) break;
        } catch (err) {
          lastError = err;
          if (attempt === modelsToTry.length - 1) throw err;
        }
      }

      if (!outputText) {
        throw lastError || new Error('Empty response from Gemini');
      }

      const rawText = outputText
        .replace(/^```json\s*/i, '')
        .replace(/```$/i, '')
        .trim();
      const parsed = JSON.parse(rawText);
      return res.json({ data: parsed });
    } catch (err) {
      console.error('Gemini section helper error:', err);
      const rawMessage = err instanceof Error ? err.message : String(err);
      const isBusy =
        rawMessage.includes('503') ||
        rawMessage.includes('429') ||
        rawMessage.includes('UNAVAILABLE') ||
        rawMessage.includes('high demand');
      return res.status(isBusy ? 503 : 502).json({
        error: isBusy
          ? 'AI সার্ভারে এখন সাময়িক ব্যস্ততা রয়েছে। কয়েক সেকেন্ড পর আবার ক্লিক করুন।'
          : `AI কন্টেন্ট তৈরিতে সমস্যা হয়েছে: ${rawMessage}`,
      });
    }
  });

  app.post('/api/ai-product-image', async (req, res) => {
    const pixabayKey = process.env.PIXABAY_API_KEY?.trim();
    const unsplashKey = process.env.UNSPLASH_ACCESS_KEY?.trim();
    const pexelsKey = process.env.PEXELS_API_KEY?.trim();

    if (!pixabayKey && !unsplashKey && !pexelsKey) {
      return res.status(503).json({
        missingKey: true,
        error:
          'অটো ছবি আনতে Settings > Secrets প্যানেলে PIXABAY_API_KEY অথবা UNSPLASH_ACCESS_KEY যুক্ত করুন।',
      });
    }

    const { productTitle, productCategory, promptNote, count, searchKeywords } = req.body ?? {};
    const directKeywords =
      typeof searchKeywords === 'string'
        ? searchKeywords
            .replace(/[^a-zA-Z0-9\s]/g, ' ')
            .replace(/\s+/g, ' ')
            .trim()
            .split(' ')
            .slice(0, 4)
            .join(' ')
        : '';
    const rawContext = [productTitle, productCategory, promptNote]
      .filter((v): v is string => typeof v === 'string' && v.trim().length > 0)
      .map((v) => v.trim())
      .join(' - ');

    if (!rawContext && !directKeywords) {
      return res.status(400).json({
        error: 'ছবি খুঁজতে আগে পণ্যের নাম বা ধরন লিখুন।',
      });
    }

    const perPage = Math.min(Math.max(Number(count) || 6, 1), 10);

    const translateBengaliFallback = (text: string): string => {
      const lower = text.toLowerCase();
      const dictionary: Array<[RegExp, string]> = [
        [/মধু|modhu|honey|সুন্দরবন/i, 'organic honey jar'],
        [/সরিষার\s*তেল|সরিষা|sorisha|mustard\s*oil/i, 'mustard oil glass bottle'],
        [/ঘি|ghee|মাখন/i, 'golden ghee jar'],
        [/খেজুর|khejur|dates/i, 'dried dates fruit'],
        [/কালোজিরা|kalojira|black\s*seed/i, 'black cumin seeds'],
        [/চা\s*পাতা|গ্রিন\s*টি|চা|tea/i, 'green tea cup leaves'],
        [/কফি|coffee/i, 'coffee beans cup'],
        [/আম|mango/i, 'fresh ripe mango'],
        [/বাদাম|nut|almond|cashew|আখরোট/i, 'roasted nuts almonds'],
        [/পাঞ্জাবি|panjabi|kurta/i, 'mens kurta fashion'],
        [/শাড়ি|saree|jamdani|কাতান/i, 'silk saree fashion'],
        [/থ্রি\s*পিস|salwar|kameez|ড্রেস|dress/i, 'womens ethnic dress fashion'],
        [/হিজাব|hijab|ওড়না/i, 'hijab scarf fashion'],
        [/বোরকা|borka|abaya/i, 'modest abaya dress'],
        [/টি[\s-]?শার্ট|t[\s-]?shirt|পোলো|polo/i, 'cotton t-shirt fashion'],
        [/শার্ট|shirt/i, 'mens casual shirt'],
        [/জিন্স|প্যান্ট|jeans|pant/i, 'denim jeans trousers'],
        [/জ্যাকেট|হুডি|jacket|hoodie/i, 'winter hoodie jacket'],
        [/স্মার্ট\s*ওয়াচ|smart\s*watch|ঘড়ি|watch/i, 'luxury wristwatch'],
        [/ইয়ারবাড|earbud|হেডফোন|headphone|airpod/i, 'wireless earbuds headphones'],
        [/পাওয়ার\s*ব্যাংক|power\s*bank|চার্জার/i, 'portable power bank charger'],
        [/স্পিকার|speaker/i, 'bluetooth speaker'],
        [/স্কিন\s*কেয়ার|সিরাম|serum|ক্রিম|cream|লোশন|ফেসওয়াশ|facewash/i, 'skincare serum bottle'],
        [/আতর|পারফিউম|perfume|attar/i, 'luxury perfume bottle'],
        [/শ্যাম্পু|তেল|hair\s*oil|shampoo/i, 'hair care oil bottle'],
        [/সাবান|soap/i, 'handmade natural soap'],
        [/জুতা|স্নিকার|sneaker|shoe|স্যান্ডেল/i, 'casual sneakers shoes'],
        [/ব্যাগ|ব্যাকপ্যাক|bag|backpack|পার্স/i, 'leather bag backpack'],
        [/চশমা|সানগ্লাস|sunglass|glass/i, 'sunglasses eyewear'],
        [/ল্যাম্প|লাইট|lamp|light/i, 'modern desk lamp'],
        [/মোবাইল|ফোন|phone|স্ট্যান্ড|tripod/i, 'smartphone accessory stand'],
        [/বই|কুরআন|book/i, 'books hardcover'],
        [/খেলনা|toy|বাচ্চা|baby/i, 'kids educational toy'],
      ];

      const matched: string[] = [];
      for (const [pattern, eng] of dictionary) {
        if (pattern.test(lower) && !matched.includes(eng)) {
          matched.push(eng);
        }
      }
      if (matched.length > 0) {
        return matched.slice(0, 2).join(' ');
      }

      const asciiOnly = text
        .replace(/[^a-zA-Z0-9\s]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      return asciiOnly;
    };

    let searchQuery =
      directKeywords ||
      translateBengaliFallback(
        [productTitle, promptNote, productCategory].filter(Boolean).join(' ')
      );

    const geminiKey = process.env.GEMINI_API_KEY?.trim();
    if (!directKeywords && geminiKey && geminiKey !== 'MY_GEMINI_API_KEY') {
      try {
        const ai = getSharedAiClient(geminiKey);
        const translatePromise = ai.interactions.create({
          model: 'gemini-3.5-flash-lite',
          input: `Convert this Bangladeshi e-commerce product into 2-3 English stock photo keywords only (no quotes, no punctuation): ${rawContext}`,
          generation_config: { thinking_level: 'minimal' },
          store: false,
        });
        const timeoutPromise = new Promise<null>((resolve) =>
          setTimeout(() => resolve(null), 2000)
        );
        const queryResp = await Promise.race([translatePromise, timeoutPromise]);
        const aiQuery = (queryResp?.output_text || '')
          .replace(/[^a-zA-Z0-9\s]/g, ' ')
          .replace(/\s+/g, ' ')
          .trim();
        if (aiQuery && aiQuery.length >= 2) {
          searchQuery = aiQuery.split(' ').slice(0, 4).join(' ');
        }
      } catch (err) {
        console.warn('Image keyword translation fallback:', err);
      }
    }

    if (!searchQuery) {
      searchQuery = 'ecommerce product studio';
    }

    try {
      // 1. Try Pixabay if configured (instant free key, no approval wait)
      if (pixabayKey) {
        const queryPixabay = async (q: string, useMinWidth: boolean) => {
          const params = new URLSearchParams({
            key: pixabayKey,
            q,
            image_type: 'photo',
            per_page: String(Math.max(perPage, 4)),
            safesearch: 'true',
            ...(useMinWidth ? { min_width: '800' } : {}),
          });
          return fetch(`https://pixabay.com/api/?${params.toString()}`);
        };

        let pbResp = await queryPixabay(searchQuery, true);
        if (!pbResp.ok) {
          const errText = await pbResp.text();
          return res.status(pbResp.status).json({
            error:
              pbResp.status === 400 || pbResp.status === 401 || pbResp.status === 403
                ? 'আপনার PIXABAY_API_KEY সঠিক নয়। Settings > Secrets যাচাই করুন।'
                : `Pixabay API ত্রুটি (${pbResp.status}): ${errText.slice(0, 120)}`,
          });
        }
        let pbJson = (await pbResp.json()) as {
          hits?: Array<{
            id: number;
            largeImageURL?: string;
            webformatURL?: string;
            previewURL?: string;
            tags?: string;
            user?: string;
          }>;
        };

        // Broaden query if specific multi-word search returned few hits
        if (!pbJson.hits || pbJson.hits.length === 0) {
          const shorterQuery = searchQuery.split(' ').slice(0, 2).join(' ');
          pbResp = await queryPixabay(shorterQuery || searchQuery, false);
          if (pbResp.ok) {
            pbJson = await pbResp.json();
          }
        }
        if (!pbJson.hits || pbJson.hits.length === 0) {
          const singleWord = searchQuery.split(' ')[0] || 'product';
          pbResp = await queryPixabay(singleWord, false);
          if (pbResp.ok) {
            pbJson = await pbResp.json();
          }
        }

        const photos = (pbJson.hits || [])
          .map((h) => ({
            id: h.id,
            url: h.largeImageURL || h.webformatURL || '',
            thumbUrl: h.webformatURL || h.previewURL || '',
            alt: h.tags || searchQuery,
            photographer: h.user || 'Pixabay',
          }))
          .filter((p) => Boolean(p.url));

        if (photos.length > 0) {
          return res.json({ provider: 'Pixabay', query: searchQuery, photos });
        }
      }

      // 2. Try Unsplash if configured
      if (unsplashKey) {
        const params = new URLSearchParams({
          query: searchQuery,
          per_page: String(perPage),
          orientation: 'landscape',
        });
        const usResp = await fetch(`https://api.unsplash.com/search/photos?${params.toString()}`, {
          headers: {
            Authorization: `Client-ID ${unsplashKey}`,
          },
        });
        if (!usResp.ok) {
          const errText = await usResp.text();
          return res.status(usResp.status).json({
            error:
              usResp.status === 401 || usResp.status === 403
                ? 'আপনার UNSPLASH_ACCESS_KEY সঠিক নয়। Settings > Secrets যাচাই করুন।'
                : `Unsplash API ত্রুটি (${usResp.status}): ${errText.slice(0, 120)}`,
          });
        }
        const usJson = (await usResp.json()) as {
          results?: Array<{
            id: string;
            alt_description?: string;
            user?: { name?: string };
            urls?: { regular?: string; full?: string; small?: string };
          }>;
        };
        const photos = (usJson.results || [])
          .map((u, idx) => ({
            id: idx + 1,
            url: u.urls?.regular || u.urls?.full || '',
            thumbUrl: u.urls?.small || u.urls?.regular || '',
            alt: u.alt_description || searchQuery,
            photographer: u.user?.name || 'Unsplash',
          }))
          .filter((p) => Boolean(p.url));

        if (photos.length > 0) {
          return res.json({ provider: 'Unsplash', query: searchQuery, photos });
        }
      }

      // 3. Try Pexels if configured
      if (pexelsKey) {
        const fetchPexels = async (q: string, useOrientation: boolean) => {
          const params = new URLSearchParams({
            query: q,
            per_page: String(perPage),
            ...(useOrientation ? { orientation: 'landscape' } : {}),
          });
          return fetch(`https://api.pexels.com/v1/search?${params.toString()}`, {
            headers: { Authorization: pexelsKey },
          });
        };

        let pexelsResp = await fetchPexels(searchQuery, true);
        if (!pexelsResp.ok) {
          const errText = await pexelsResp.text();
          return res.status(pexelsResp.status).json({
            error:
              pexelsResp.status === 401 || pexelsResp.status === 403
                ? 'আপনার PEXELS_API_KEY সঠিক নয়। Settings > Secrets যাচাই করুন।'
                : `Pexels API ত্রুটি (${pexelsResp.status}): ${errText.slice(0, 120)}`,
          });
        }

        let pexelsJson = (await pexelsResp.json()) as {
          photos?: Array<{
            id: number;
            alt?: string;
            photographer?: string;
            src?: { large2x?: string; large?: string; medium?: string; original?: string };
          }>;
        };

        if (!pexelsJson.photos || pexelsJson.photos.length === 0) {
          pexelsResp = await fetchPexels(searchQuery, false);
          if (pexelsResp.ok) {
            pexelsJson = await pexelsResp.json();
          }
        }

        const photos = (pexelsJson.photos || [])
          .map((p) => ({
            id: p.id,
            url: p.src?.large2x || p.src?.large || p.src?.original || '',
            thumbUrl: p.src?.medium || p.src?.large || '',
            alt: p.alt || searchQuery,
            photographer: p.photographer || 'Pexels',
          }))
          .filter((p) => Boolean(p.url));

        if (photos.length > 0) {
          return res.json({ provider: 'Pexels', query: searchQuery, photos });
        }
      }

      return res.status(404).json({
        error: `"${searchQuery}" এর জন্য উপযুক্ত ছবি পাওয়া যায়নি। অন্য একটি নাম দিয়ে চেষ্টা করুন।`,
      });
    } catch (err) {
      console.error('Image search error:', err);
      return res.status(502).json({
        error: 'ছবির সার্ভারের সাথে সংযোগ করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।',
      });
    }
  });

  const resolveGitHubConfig = () => {
    const token = cleanEnvVal(process.env.GITHUB_TOKEN);
    const rawOwner = cleanEnvVal(process.env.GITHUB_OWNER);
    const rawRepo = cleanEnvVal(process.env.GITHUB_REPO);
    const branch = cleanEnvVal(process.env.GITHUB_BRANCH) || 'main';

    let owner = rawOwner
      .replace(/^https?:\/+/i, '')
      .replace(/^github\.com\//i, '')
      .replace(/^\/+|\/+$/g, '')
      .split('/')[0] || '';

    let repo = rawRepo
      .replace(/^https?:\/+/i, '')
      .replace(/^github\.com\//i, '')
      .replace(/\.git$/i, '')
      .replace(/^\/+|\/+$/g, '');

    if (repo.includes('/')) {
      const parts = repo.split('/').filter(Boolean);
      if (parts.length >= 2) {
        if (!owner) owner = parts[0];
        repo = parts[parts.length - 1];
      } else {
        repo = parts[0] || '';
      }
    }

    const envVercelUrl = cleanEnvVal(
      process.env.VERCEL_LIVE_BASE_URL || process.env.PUBLIC_VERCEL_BASE_URL
    );
    const autoVercelUrl = cleanEnvVal(process.env.VERCEL_PROJECT_PRODUCTION_URL)
      ? `https://${cleanEnvVal(process.env.VERCEL_PROJECT_PRODUCTION_URL).replace(/^https?:\/+/i, '')}`
      : '';
    const rawVercelUrl =
      envVercelUrl || autoVercelUrl || 'https://landing-page-by-client-xz2y.vercel.app';
    const vercelBaseUrl = rawVercelUrl.replace(/\/+$/, '');

    const configured = Boolean(token && owner && repo);
    const rawRepoHadPrefix = rawRepo !== repo;
    return { token, owner, repo, branch, vercelBaseUrl, configured, rawRepoHadPrefix };
  };

  const sanitizeLiveSiteSlug = (rawSlug: string): string => {
    const clean = String(rawSlug || '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 100);
    if (!clean || ['api', 'assets', 'src', 'public', 'node_modules', 'favicon', 'index'].includes(clean)) {
      return '';
    }
    return clean;
  };

  const fetchGitHubSiteFile = async (
    safeSlug: string,
    fileName: string
  ): Promise<string | null> => {
    const { token, owner, repo, branch } = resolveGitHubConfig();
    const ghOwner = owner || cleanEnvVal(process.env.VERCEL_GIT_REPO_OWNER);
    const ghRepo = repo || cleanEnvVal(process.env.VERCEL_GIT_REPO_SLUG);
    const ghBranch = branch || cleanEnvVal(process.env.VERCEL_GIT_COMMIT_REF) || 'main';
    if (!ghOwner || !ghRepo) return null;

    if (token) {
      try {
        const apiUrl = `https://api.github.com/repos/${encodeURIComponent(ghOwner)}/${encodeURIComponent(ghRepo)}/contents/sites/${encodeURIComponent(safeSlug)}/${fileName}?ref=${encodeURIComponent(ghBranch)}`;
        const resp = await fetch(apiUrl, {
          cache: 'no-store',
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/vnd.github.raw+json',
            'X-GitHub-Api-Version': '2022-11-28',
            'User-Agent': 'CodeKarigor-Publish-Bot',
          },
        });
        if (resp.ok) {
          return await resp.text();
        }
      } catch {
        // Fall through to raw URL attempt
      }
    }

    try {
      const rawUrl = `https://raw.githubusercontent.com/${encodeURIComponent(ghOwner)}/${encodeURIComponent(ghRepo)}/${encodeURIComponent(ghBranch)}/sites/${encodeURIComponent(safeSlug)}/${fileName}?t=${Date.now()}`;
      const resp = await fetch(rawUrl, {
        cache: 'no-store',
        headers: { 'User-Agent': 'CodeKarigor-Publish-Bot' },
      });
      if (resp.ok) {
        return await resp.text();
      }
    } catch {
      // Ignore network errors
    }

    return null;
  };

  const readLocalSiteFile = (safeSlug: string, fileName: string): string | null => {
    const localCandidates = [
      path.resolve(process.cwd(), 'sites', safeSlug, fileName),
      path.resolve(__dirname, 'sites', safeSlug, fileName),
    ];
    for (const candidate of localCandidates) {
      try {
        if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
          return fs.readFileSync(candidate, 'utf8');
        }
      } catch {
        // Ignore filesystem read issues
      }
    }
    return null;
  };

  const fetchPublishedSiteHtml = async (rawSlug: string): Promise<string | null> => {
    const safeSlug = sanitizeLiveSiteSlug(rawSlug);
    if (!safeSlug) return null;
    return readLocalSiteFile(safeSlug, 'index.html') || (await fetchGitHubSiteFile(safeSlug, 'index.html'));
  };

  const fetchPublishedSiteData = async (
    rawSlug: string,
    preloadedHtml?: string | null
  ): Promise<Record<string, unknown> | null> => {
    const safeSlug = sanitizeLiveSiteSlug(rawSlug);
    if (!safeSlug) return null;

    const rawJson =
      readLocalSiteFile(safeSlug, 'data.json') || (await fetchGitHubSiteFile(safeSlug, 'data.json'));
    if (rawJson) {
      try {
        const parsed = JSON.parse(rawJson);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          return parsed as Record<string, unknown>;
        }
      } catch {
        // Fallback to embedded script tag
      }
    }

    const html = preloadedHtml ?? (await fetchPublishedSiteHtml(safeSlug));
    if (html) {
      const match = html.match(/<script[^>]*id=["']ck-page-data["'][^>]*>([\s\S]*?)<\/script>/i);
      if (match && match[1]) {
        try {
          const parsed = JSON.parse(match[1].trim());
          if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
            return parsed as Record<string, unknown>;
          }
        } catch {
          // Ignore malformed embedded JSON
        }
      }
    }

    return null;
  };

  const escapeHtmlAttr = (text: string): string =>
    text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const safeJsonForInlineScript = (data: unknown): string =>
    JSON.stringify(data)
      .replace(/</g, '\\u003c')
      .replace(/>/g, '\\u003e')
      .replace(/&/g, '\\u0026')
      .replace(/\u2028/g, '\\u2028')
      .replace(/\u2029/g, '\\u2029');

  const injectPublishedDataIntoShell = (
    shellHtml: string,
    pageData: Record<string, unknown>
  ): string => {
    const productTitle =
      typeof pageData.productTitle === 'string' && pageData.productTitle.trim()
        ? pageData.productTitle.trim()
        : 'Landing Page';
    const brandName =
      typeof pageData.brandName === 'string' && pageData.brandName.trim()
        ? pageData.brandName.trim()
        : '';
    const pageTitle = brandName ? `${productTitle} | ${brandName}` : productTitle;
    const scriptTag = `<script>window.__CK_PUBLISHED_PAGE__=${safeJsonForInlineScript(pageData)};</script>`;

    let result = shellHtml.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlAttr(pageTitle)}</title>`);
    if (result.includes('</head>')) {
      result = result.replace('</head>', `${scriptTag}\n</head>`);
    } else {
      result = `${scriptTag}${result}`;
    }
    return result;
  };

  const loadProductionSpaShell = async (req: express.Request): Promise<string | null> => {
    const distCandidates = [
      path.resolve(__dirname, 'dist', 'index.html'),
      path.resolve(process.cwd(), 'dist', 'index.html'),
    ];
    for (const candidate of distCandidates) {
      try {
        if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
          return fs.readFileSync(candidate, 'utf8');
        }
      } catch {
        // Try next candidate
      }
    }

    const host = req.headers['x-forwarded-host'] || req.headers.host;
    if (typeof host === 'string' && host.trim()) {
      const protoHeader = req.headers['x-forwarded-proto'];
      const proto =
        typeof protoHeader === 'string' && protoHeader.trim()
          ? protoHeader.split(',')[0].trim()
          : 'https';
      try {
        const resp = await fetch(`${proto}://${host.trim()}/index.html`, {
          cache: 'no-store',
          headers: { 'User-Agent': 'CodeKarigor-Publish-Bot' },
        });
        if (resp.ok) {
          const text = await resp.text();
          if (
            !text.includes('__CK_PUBLISHED_PAGE__') &&
            (text.includes('<!doctype html') || text.includes('<!DOCTYPE html'))
          ) {
            return text;
          }
        }
      } catch {
        // Fallback to raw html
      }
    }

    return null;
  };

  const renderSiteNotFoundHtml = (slug: string): string => `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>পেজটি পাওয়া যায়নি</title>
  <style>
    body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#F3F4F6;font-family:system-ui,-apple-system,sans-serif;color:#0F172A;padding:16px}
    .box{max-width:420px;width:100%;background:#fff;border:1px solid #0F172A;padding:24px;text-align:center}
    h1{margin:0 0 8px;font-size:18px;font-weight:800}
    p{margin:0 0 18px;font-size:13px;line-height:1.6;color:#475569}
    a{display:inline-block;padding:10px 18px;background:#1D56DB;color:#fff;text-decoration:none;font-size:13px;font-weight:700;border:1px solid #0F172A}
  </style>
</head>
<body>
  <div class="box">
    <h1>ল্যান্ডিং পেজটি পাওয়া যায়নি</h1>
    <p><strong>/${escapeHtmlAttr(slug)}/</strong> লিংকটি এখনো পাবলিশ করা হয়নি অথবা মুছে ফেলা হয়েছে।</p>
    <a href="/">হোম পেজে যান</a>
  </div>
</body>
</html>`;

  const servePublishedSiteResponse = async (
    rawSlug: string,
    req: express.Request,
    res: express.Response
  ) => {
    const pageData = await fetchPublishedSiteData(rawSlug);
    if (pageData) {
      const shell = await loadProductionSpaShell(req);
      if (shell) {
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
        return res.status(200).send(injectPublishedDataIntoShell(shell, pageData));
      }
    }

    const html = await fetchPublishedSiteHtml(rawSlug);
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    if (html) {
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
      return res.status(200).send(html);
    }
    return res.status(404).send(renderSiteNotFoundHtml(rawSlug));
  };

  app.locals.fetchPublishedSiteHtml = fetchPublishedSiteHtml;
  app.locals.fetchPublishedSiteData = fetchPublishedSiteData;
  app.locals.injectPublishedDataIntoShell = injectPublishedDataIntoShell;

  app.use(async (req, res, next) => {
    const rawSiteSlug = typeof req.query.__siteSlug === 'string' ? req.query.__siteSlug.trim() : '';
    if (!rawSiteSlug) return next();
    return servePublishedSiteResponse(rawSiteSlug, req, res);
  });

  app.get('/api/live-site/:slug', async (req, res) => {
    return servePublishedSiteResponse(req.params.slug, req, res);
  });

  app.get('/api/github/status', (_req, res) => {
    const { owner, repo, branch, vercelBaseUrl, configured, rawRepoHadPrefix } = resolveGitHubConfig();
    return res.json({
      configured,
      repo: configured ? `${owner}/${repo}` : null,
      branch,
      vercelBaseUrl,
      ...(rawRepoHadPrefix ? { needsCleanup: true } : {}),
    });
  });

  app.post('/api/github/push-landing', async (req, res) => {
    const auth = await verifyOwnerRequest(req);
    if (!auth.ok) {
      return res.status(auth.status).json({ error: auth.error });
    }
    const { token, owner, repo, branch, vercelBaseUrl } = resolveGitHubConfig();

    if (!token || !owner || !repo) {
      return res.status(503).json({
        error:
          'GitHub অটো-পুশ চালু করতে Settings > Secrets প্যানেলে GITHUB_TOKEN, GITHUB_OWNER ও GITHUB_REPO যোগ করুন।',
      });
    }

    const { slug, productTitle, clientName, htmlContent, pageData } = req.body ?? {};
    if (typeof htmlContent !== 'string' || htmlContent.trim().length < 50) {
      return res.status(400).json({ error: 'ল্যান্ডিং পেজের সম্পূর্ণ HTML কোড পাওয়া যায়নি।' });
    }

    const rawSlug = typeof slug === 'string' ? slug : 'landing-page';
    const safeSlug =
      rawSlug
        .toLowerCase()
        .replace(/[^a-z0-9-]+/g, '-')
        .replace(/^-|-$/g, '') || `site-${Date.now()}`;

    const hasValidPageData = Boolean(
      pageData && typeof pageData === 'object' && !Array.isArray(pageData)
    );
    const enrichedHtml = hasValidPageData
      ? htmlContent.includes('id="ck-page-data"')
        ? htmlContent
        : htmlContent.includes('</body>')
          ? htmlContent.replace(
              '</body>',
              `<script id="ck-page-data" type="application/json">${safeJsonForInlineScript(pageData)}</script>\n</body>`
            )
          : `${htmlContent}<script id="ck-page-data" type="application/json">${safeJsonForInlineScript(pageData)}</script>`
      : htmlContent;

    const filePath = `sites/${safeSlug}/index.html`;
    const apiBase = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${filePath}`;
    const ghHeaders = {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'CodeKarigor-Publish-Bot',
    };

    try {
      const commitMessage = `Publish landing page: ${String(productTitle || safeSlug).slice(0, 60)}${clientName ? ` (${String(clientName).slice(0, 30)})` : ''}`;

      const upsertGitHubFile = async (targetPath: string, contentUtf8: string) => {
        const targetApi = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${targetPath}`;
        let existingSha: string | undefined;
        const getResp = await fetch(`${targetApi}?ref=${encodeURIComponent(branch)}`, {
          cache: 'no-store',
          headers: ghHeaders,
        });
        if (getResp.ok) {
          const existingJson = (await getResp.json()) as { sha?: string };
          existingSha = existingJson.sha;
        }
        const putResp = await fetch(targetApi, {
          method: 'PUT',
          headers: {
            ...ghHeaders,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message: commitMessage,
            content: Buffer.from(contentUtf8, 'utf-8').toString('base64'),
            branch,
            ...(existingSha ? { sha: existingSha } : {}),
          }),
        });
        const putJson = (await putResp.json()) as {
          content?: { html_url?: string; path?: string };
          commit?: { sha?: string; html_url?: string };
          message?: string;
        };
        return { putResp, putJson };
      };

      const { putResp, putJson } = await upsertGitHubFile(filePath, enrichedHtml);
      if (!putResp.ok) {
        return res.status(putResp.status).json({
          error: `GitHub API ত্রুটি: ${putJson.message || 'কোড আপলোড ব্যর্থ হয়েছে।'}`,
        });
      }

      let savedDataJson = false;
      if (hasValidPageData) {
        try {
          const dataRes = await upsertGitHubFile(
            `sites/${safeSlug}/data.json`,
            JSON.stringify(pageData, null, 2)
          );
          savedDataJson = dataRes.putResp.ok;
        } catch (err) {
          console.error('Failed to upsert data.json:', err);
        }
      }

      const liveUrl = `${vercelBaseUrl}/${safeSlug}/`;

      return res.json({
        success: true,
        hasPageData: hasValidPageData && savedDataJson,
        filePath,
        fileUrl: putJson.content?.html_url || `https://github.com/${owner}/${repo}/blob/${branch}/${filePath}`,
        liveUrl,
        commitUrl: putJson.commit?.html_url || null,
        commitSha: putJson.commit?.sha || null,
      });
    } catch (err) {
      console.error('GitHub push error:', err);
      return res.status(502).json({
        error: 'GitHub সার্ভারের সাথে সংযোগ করতে সমস্যা হয়েছে। অনুগ্রহ করে পরে আবার চেষ্টা করুন।',
      });
    }
  });

  app.get('/api/public-config', (_req, res) => {
    const cleanEnv = (value?: string): string => {
      if (!value) return '';
      const trimmed = value.trim();
      if (
        (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
        (trimmed.startsWith("'") && trimmed.endsWith("'"))
      ) {
        return trimmed.slice(1, -1).trim();
      }
      return trimmed;
    };

    let supabaseUrl = cleanEnv(
      process.env.VITE_SUPABASE_URL ||
        process.env.SUPABASE_URL ||
        process.env.NEXT_PUBLIC_SUPABASE_URL
    ).replace(/\/+$/, '');
    if (
      supabaseUrl &&
      !supabaseUrl.startsWith('https://') &&
      !supabaseUrl.startsWith('http://') &&
      supabaseUrl.includes('.supabase.co')
    ) {
      supabaseUrl = `https://${supabaseUrl}`;
    }

    const validUrl =
      supabaseUrl.startsWith('https://') || supabaseUrl.startsWith('http://')
        ? supabaseUrl
        : '';

    const rawAnonKey = cleanEnv(
      process.env.VITE_SUPABASE_ANON_KEY ||
        process.env.SUPABASE_ANON_KEY ||
        process.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
        process.env.SUPABASE_PUBLISHABLE_KEY ||
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
    );

    const isSecretKey = rawAnonKey.startsWith('sb_secret_');
    const supabaseAnonKey = isSecretKey ? '' : rawAnonKey;

    res.setHeader('Cache-Control', 'no-store');
    return res.json({
      supabaseUrl: validUrl,
      supabaseAnonKey,
      hasUrl: Boolean(validUrl),
      hasKey: Boolean(supabaseAnonKey),
      configured: Boolean(validUrl && supabaseAnonKey),
      keyWarning: isSecretKey ? 'secret_key_used' : null,
    });
  });

  // Live Chat storage (persistent JSON file, zero external links)
  interface ServerChatMessage {
    id: string;
    threadId: string;
    sender: 'client' | 'admin';
    senderName: string;
    senderEmail?: string;
    text: string;
    createdAt: string;
  }

  interface ServerChatThread {
    id: string;
    clientName: string;
    clientEmail?: string;
    updatedAt: string;
    unreadByAdmin: number;
    messages: ServerChatMessage[];
  }

  const chatDataDir = process.env.VERCEL
    ? path.join('/tmp', 'code-karigor-data')
    : path.resolve(__dirname, 'data');
  const chatDataFile = path.join(chatDataDir, 'live-chats.json');

  const readChatThreads = (): ServerChatThread[] => {
    try {
      if (!fs.existsSync(chatDataFile)) return [];
      const raw = fs.readFileSync(chatDataFile, 'utf8');
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  const writeChatThreads = (threads: ServerChatThread[]) => {
    try {
      if (!fs.existsSync(chatDataDir)) {
        fs.mkdirSync(chatDataDir, { recursive: true });
      }
      fs.writeFileSync(chatDataFile, JSON.stringify(threads, null, 2), 'utf8');
    } catch (err) {
      console.error('Failed to persist live chats:', err);
    }
  };

  const sanitizeThreadId = (raw: unknown): string => {
    if (typeof raw !== 'string') return '';
    return raw.trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 80);
  };

  app.get('/api/live-chat/threads', async (req, res) => {
    const auth = await verifyOwnerRequest(req);
    if (!auth.ok) {
      return res.status(auth.status).json({ error: auth.error });
    }
    const threads = readChatThreads().sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
    res.setHeader('Cache-Control', 'no-store');
    return res.json({ threads });
  });

  app.get('/api/live-chat/thread/:threadId', (req, res) => {
    const threadId = sanitizeThreadId(req.params.threadId);
    if (!threadId) {
      return res.status(400).json({ error: 'সঠিক চ্যাট আইডি পাওয়া যায়নি।' });
    }
    const threads = readChatThreads();
    const thread = threads.find((t) => t.id === threadId) || null;
    res.setHeader('Cache-Control', 'no-store');
    return res.json({ thread });
  });

  app.post('/api/live-chat/messages', async (req, res) => {
    const body = req.body ?? {};
    const threadId = sanitizeThreadId(body.threadId);
    const sender: 'client' | 'admin' = body.sender === 'admin' ? 'admin' : 'client';
    if (sender === 'admin') {
      const auth = await verifyOwnerRequest(req);
      if (!auth.ok) {
        return res.status(auth.status).json({ error: auth.error });
      }
    }
    const text = typeof body.text === 'string' ? body.text.trim().slice(0, 1500) : '';
    const senderName =
      typeof body.senderName === 'string' && body.senderName.trim()
        ? body.senderName.trim().slice(0, 80)
        : sender === 'admin'
          ? 'সাপোর্ট টিম'
          : 'ক্লায়েন্ট';
    const senderEmail =
      typeof body.senderEmail === 'string' && body.senderEmail.trim()
        ? body.senderEmail.trim().slice(0, 120)
        : undefined;

    if (!threadId) {
      return res.status(400).json({ error: 'চ্যাট সেশন আইডি পাওয়া যায়নি।' });
    }
    if (!text) {
      return res.status(400).json({ error: 'মেসেজ লিখুন।' });
    }

    const nowIso = new Date().toISOString();
    const message: ServerChatMessage = {
      id: `msg_${crypto.randomBytes(6).toString('hex')}`,
      threadId,
      sender,
      senderName,
      senderEmail,
      text,
      createdAt: nowIso,
    };

    const threads = readChatThreads();
    let thread = threads.find((t) => t.id === threadId);
    if (!thread) {
      thread = {
        id: threadId,
        clientName: sender === 'client' ? senderName : 'ক্লায়েন্ট',
        clientEmail: sender === 'client' ? senderEmail : undefined,
        updatedAt: nowIso,
        unreadByAdmin: sender === 'client' ? 1 : 0,
        messages: [message],
      };
      threads.push(thread);
    } else {
      if (sender === 'client') {
        if (senderName && senderName !== 'ক্লায়েন্ট') thread.clientName = senderName;
        if (senderEmail) thread.clientEmail = senderEmail;
        thread.unreadByAdmin = (thread.unreadByAdmin || 0) + 1;
      } else {
        thread.unreadByAdmin = 0;
      }
      thread.updatedAt = nowIso;
      thread.messages.push(message);
      if (thread.messages.length > 300) {
        thread.messages = thread.messages.slice(-300);
      }
    }

    writeChatThreads(threads);
    return res.json({ thread, message });
  });

  app.post('/api/live-chat/threads/:threadId/read', async (req, res) => {
    const auth = await verifyOwnerRequest(req);
    if (!auth.ok) {
      return res.status(auth.status).json({ error: auth.error });
    }
    const threadId = sanitizeThreadId(req.params.threadId);
    if (!threadId) {
      return res.status(400).json({ error: 'Invalid threadId' });
    }
    const threads = readChatThreads();
    const thread = threads.find((t) => t.id === threadId);
    if (thread) {
      thread.unreadByAdmin = 0;
      writeChatThreads(threads);
    }
    return res.json({ success: true });
  });

  app.delete('/api/live-chat/threads/:threadId', async (req, res) => {
    const auth = await verifyOwnerRequest(req);
    if (!auth.ok) {
      return res.status(auth.status).json({ error: auth.error });
    }
    const threadId = sanitizeThreadId(req.params.threadId);
    if (!threadId) {
      return res.status(400).json({ error: 'Invalid threadId' });
    }
    const nextThreads = readChatThreads().filter((t) => t.id !== threadId);
    writeChatThreads(nextThreads);
    return res.json({ success: true });
  });

  // Owner Site Settings (persistent JSON file, public read / owner-only write)
  interface ServerSiteSettings {
    hotline: string;
    paymentNumber: string;
    monthlyPrice: number;
    permanentPrice: number;
    announcement: string;
    allowNewPages: boolean;
    maintenanceMode: boolean;
    updatedAt?: string;
  }

  const siteSettingsFile = path.join(chatDataDir, 'site-settings.json');
  const defaultSiteSettings: ServerSiteSettings = {
    hotline: '01804983626',
    paymentNumber: cleanEnvVal(process.env.VITE_MERCHANT_PAYMENT_NUMBER) || '01869721691',
    monthlyPrice: 49,
    permanentPrice: 199,
    announcement: '',
    allowNewPages: true,
    maintenanceMode: false,
  };

  const readSiteSettings = (): ServerSiteSettings => {
    try {
      if (!fs.existsSync(siteSettingsFile)) return { ...defaultSiteSettings };
      const parsed = JSON.parse(fs.readFileSync(siteSettingsFile, 'utf8'));
      return {
        hotline:
          typeof parsed.hotline === 'string' ? parsed.hotline.slice(0, 32) : defaultSiteSettings.hotline,
        paymentNumber:
          typeof parsed.paymentNumber === 'string'
            ? parsed.paymentNumber.slice(0, 32)
            : defaultSiteSettings.paymentNumber,
        monthlyPrice: Number.isFinite(Number(parsed.monthlyPrice))
          ? Math.max(0, Math.min(100000, Math.round(Number(parsed.monthlyPrice))))
          : defaultSiteSettings.monthlyPrice,
        permanentPrice: Number.isFinite(Number(parsed.permanentPrice))
          ? Math.max(0, Math.min(500000, Math.round(Number(parsed.permanentPrice))))
          : defaultSiteSettings.permanentPrice,
        announcement:
          typeof parsed.announcement === 'string' ? parsed.announcement.slice(0, 240) : '',
        allowNewPages: typeof parsed.allowNewPages === 'boolean' ? parsed.allowNewPages : true,
        maintenanceMode:
          typeof parsed.maintenanceMode === 'boolean' ? parsed.maintenanceMode : false,
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : undefined,
      };
    } catch {
      return { ...defaultSiteSettings };
    }
  };

  app.get('/api/owner/site-settings', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    return res.json({ settings: readSiteSettings() });
  });

  app.put('/api/owner/site-settings', async (req, res) => {
    const auth = await verifyOwnerRequest(req);
    if (!auth.ok) {
      return res.status(auth.status).json({ error: auth.error });
    }
    const body = req.body ?? {};
    const current = readSiteSettings();
    const next: ServerSiteSettings = {
      hotline:
        typeof body.hotline === 'string' && body.hotline.trim()
          ? body.hotline.trim().replace(/[^0-9+\-\s]/g, '').slice(0, 32)
          : current.hotline,
      paymentNumber:
        typeof body.paymentNumber === 'string' && body.paymentNumber.trim()
          ? body.paymentNumber.trim().replace(/[^0-9+\-\s]/g, '').slice(0, 32)
          : current.paymentNumber,
      monthlyPrice: Number.isFinite(Number(body.monthlyPrice))
        ? Math.max(0, Math.min(100000, Math.round(Number(body.monthlyPrice))))
        : current.monthlyPrice,
      permanentPrice: Number.isFinite(Number(body.permanentPrice))
        ? Math.max(0, Math.min(500000, Math.round(Number(body.permanentPrice))))
        : current.permanentPrice,
      announcement:
        typeof body.announcement === 'string' ? body.announcement.trim().slice(0, 240) : '',
      allowNewPages:
        typeof body.allowNewPages === 'boolean' ? body.allowNewPages : current.allowNewPages,
      maintenanceMode:
        typeof body.maintenanceMode === 'boolean'
          ? body.maintenanceMode
          : current.maintenanceMode,
      updatedAt: new Date().toISOString(),
    };
    try {
      if (!fs.existsSync(chatDataDir)) {
        fs.mkdirSync(chatDataDir, { recursive: true });
      }
      fs.writeFileSync(siteSettingsFile, JSON.stringify(next, null, 2), 'utf8');
    } catch (err) {
      console.error('Failed to save site settings:', err);
      return res.status(500).json({ error: 'সেটিংস সেভ করা যায়নি।' });
    }
    return res.json({ settings: next });
  });

  // Owner Activity Tracking (logins, created pages, orders)
  interface LoggedUserRecord {
    id: string;
    email: string;
    name: string;
    provider: string;
    loginCount: number;
    firstLoginAt: string;
    lastLoginAt: string;
  }

  interface CreatedPageRecord {
    id: string;
    productTitle: string;
    templateId: string;
    price: number;
    regularPrice?: number;
    offerPrice?: number;
    brandName?: string;
    whatsappNumber?: string;
    customSlug?: string;
    creatorName: string;
    creatorEmail: string;
    createdAt: string;
    pageData?: Record<string, unknown>;
  }

  interface PlatformOrderLog {
    id: string;
    orderId: string;
    productTitle: string;
    customerName: string;
    customerPhone: string;
    grandTotal: number;
    paymentMethod: string;
    status: string;
    createdAt: string;
  }

  interface OwnerActivityStore {
    users: LoggedUserRecord[];
    pages: CreatedPageRecord[];
    orders: PlatformOrderLog[];
  }

  const activityFile = path.join(chatDataDir, 'owner-activity.json');

  const readActivityStore = (): OwnerActivityStore => {
    try {
      if (!fs.existsSync(activityFile)) {
        return { users: [], pages: [], orders: [] };
      }
      const parsed = JSON.parse(fs.readFileSync(activityFile, 'utf8'));
      return {
        users: Array.isArray(parsed.users) ? parsed.users : [],
        pages: Array.isArray(parsed.pages) ? parsed.pages : [],
        orders: Array.isArray(parsed.orders) ? parsed.orders : [],
      };
    } catch {
      return { users: [], pages: [], orders: [] };
    }
  };

  const writeActivityStore = (store: OwnerActivityStore) => {
    try {
      if (!fs.existsSync(chatDataDir)) {
        fs.mkdirSync(chatDataDir, { recursive: true });
      }
      fs.writeFileSync(activityFile, JSON.stringify(store, null, 2), 'utf8');
    } catch (err) {
      console.error('Failed to persist owner activity:', err);
    }
  };

  // Track a verified user login (derives email/id strictly from Supabase Auth token)
  app.post('/api/track/login', async (req, res) => {
    const authHeader = req.headers.authorization;
    const token =
      typeof authHeader === 'string' && authHeader.toLowerCase().startsWith('bearer ')
        ? authHeader.slice(7).trim()
        : '';
    if (!token) {
      return res.status(401).json({ error: 'Token missing' });
    }
    const { url, anonKey } = getSupabasePublicCreds();
    if (!url || !anonKey) {
      return res.json({ tracked: false });
    }
    try {
      const resp = await fetch(`${url}/auth/v1/user`, {
        headers: {
          Authorization: `Bearer ${token}`,
          apikey: anonKey,
        },
      });
      if (!resp.ok) {
        return res.status(401).json({ error: 'Invalid token' });
      }
      const user = (await resp.json()) as {
        id?: string;
        email?: string;
        app_metadata?: { provider?: string };
        user_metadata?: { full_name?: string };
      };
      const email = (user.email || '').trim().toLowerCase();
      const id = (user.id || email).slice(0, 100);
      if (!email) {
        return res.json({ tracked: false });
      }
      const name = (user.user_metadata?.full_name || email.split('@')[0] || 'ইউজার').slice(0, 80);
      const provider = (user.app_metadata?.provider || 'email').slice(0, 32);
      const nowIso = new Date().toISOString();

      const store = readActivityStore();
      const existing = store.users.find((u) => u.email === email);
      if (existing) {
        existing.name = name || existing.name;
        existing.provider = provider || existing.provider;
        existing.loginCount = (existing.loginCount || 1) + 1;
        existing.lastLoginAt = nowIso;
      } else {
        store.users.unshift({
          id,
          email,
          name,
          provider,
          loginCount: 1,
          firstLoginAt: nowIso,
          lastLoginAt: nowIso,
        });
        if (store.users.length > 500) store.users = store.users.slice(0, 500);
      }
      writeActivityStore(store);
      return res.json({ tracked: true });
    } catch {
      return res.json({ tracked: false });
    }
  });

  // Track a newly created/updated landing page
  app.post('/api/track/page', (req, res) => {
    const body = req.body ?? {};
    const productTitle =
      typeof body.productTitle === 'string' ? body.productTitle.trim().slice(0, 140) : '';
    if (!productTitle) {
      return res.status(400).json({ error: 'productTitle required' });
    }
    const templateId =
      typeof body.templateId === 'string' ? body.templateId.trim().slice(0, 50) : 'default';
    const price = Number.isFinite(Number(body.price))
      ? Math.max(0, Math.min(10000000, Math.round(Number(body.price))))
      : 0;
    const creatorName =
      typeof body.creatorName === 'string' && body.creatorName.trim()
        ? body.creatorName.trim().slice(0, 80)
        : 'ভিজিটর';
    const creatorEmail =
      typeof body.creatorEmail === 'string' ? body.creatorEmail.trim().slice(0, 120) : '';

    const regularPrice = Number.isFinite(Number(body.regularPrice))
      ? Math.max(0, Math.min(10000000, Math.round(Number(body.regularPrice))))
      : price;
    const offerPrice = Number.isFinite(Number(body.offerPrice))
      ? Math.max(0, Math.min(10000000, Math.round(Number(body.offerPrice))))
      : price;
    const brandName =
      typeof body.brandName === 'string' ? body.brandName.trim().slice(0, 100) : '';
    const whatsappNumber =
      typeof body.whatsappNumber === 'string'
        ? body.whatsappNumber.trim().replace(/[^0-9+\-\s]/g, '').slice(0, 32)
        : '';
    const customSlug =
      typeof body.customSlug === 'string'
        ? body.customSlug.trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 80)
        : '';

    let safePageData: Record<string, unknown> | undefined;
    if (body.pageData && typeof body.pageData === 'object' && !Array.isArray(body.pageData)) {
      try {
        const cloned = JSON.parse(JSON.stringify(body.pageData)) as Record<string, unknown>;
        if (Array.isArray(cloned.productImages)) {
          cloned.productImages = cloned.productImages
            .filter((img): img is string => typeof img === 'string')
            .filter((img) => img.length <= 260000)
            .slice(0, 8);
        }
        if (JSON.stringify(cloned).length <= 450000) {
          safePageData = cloned;
        }
      } catch {
        safePageData = undefined;
      }
    }

    const record: CreatedPageRecord = {
      id: `pg_${crypto.randomBytes(5).toString('hex')}`,
      productTitle,
      templateId,
      price,
      regularPrice,
      offerPrice,
      brandName,
      whatsappNumber,
      customSlug,
      creatorName,
      creatorEmail,
      createdAt: new Date().toISOString(),
      pageData: safePageData,
    };
    const store = readActivityStore();
    store.pages.unshift(record);
    if (store.pages.length > 500) store.pages = store.pages.slice(0, 500);
    writeActivityStore(store);
    return res.json({ success: true, id: record.id });
  });

  // Track a customer order placed on any landing page
  app.post('/api/track/order', (req, res) => {
    const body = req.body ?? {};
    const customerName =
      typeof body.customerName === 'string' ? body.customerName.trim().slice(0, 100) : '';
    const customerPhone =
      typeof body.customerPhone === 'string' ? body.customerPhone.trim().slice(0, 32) : '';
    if (!customerName || !customerPhone) {
      return res.status(400).json({ error: 'customerName and customerPhone required' });
    }
    const record: PlatformOrderLog = {
      id: `ord_${crypto.randomBytes(5).toString('hex')}`,
      orderId:
        typeof body.orderId === 'string' ? body.orderId.trim().slice(0, 40) : `${Date.now()}`,
      productTitle:
        typeof body.productTitle === 'string' ? body.productTitle.trim().slice(0, 140) : 'পণ্য',
      customerName,
      customerPhone,
      grandTotal: Number.isFinite(Number(body.grandTotal))
        ? Math.max(0, Math.min(10000000, Math.round(Number(body.grandTotal))))
        : 0,
      paymentMethod:
        typeof body.paymentMethod === 'string' ? body.paymentMethod.trim().slice(0, 20) : 'cod',
      status: typeof body.status === 'string' ? body.status.trim().slice(0, 24) : 'pending',
      createdAt: new Date().toISOString(),
    };
    const store = readActivityStore();
    store.orders.unshift(record);
    if (store.orders.length > 500) store.orders = store.orders.slice(0, 500);
    writeActivityStore(store);
    return res.json({ success: true, id: record.id });
  });

  // Owner-only: fetch full activity lists (users, pages, orders)
  app.get('/api/owner/activity', async (req, res) => {
    const auth = await verifyOwnerRequest(req);
    if (!auth.ok) {
      return res.status(auth.status).json({ error: auth.error });
    }
    const store = readActivityStore();
    res.setHeader('Cache-Control', 'no-store');
    return res.json({
      users: store.users.sort(
        (a, b) => new Date(b.lastLoginAt).getTime() - new Date(a.lastLoginAt).getTime()
      ),
      pages: store.pages,
      orders: store.orders,
    });
  });

  // Owner-only: delete a tracked page or order log
  app.delete('/api/owner/pages/:pageId', async (req, res) => {
    const auth = await verifyOwnerRequest(req);
    if (!auth.ok) {
      return res.status(auth.status).json({ error: auth.error });
    }
    const targetId = typeof req.params.pageId === 'string' ? req.params.pageId.trim() : '';
    const store = readActivityStore();
    store.pages = store.pages.filter((p) => p.id !== targetId);
    writeActivityStore(store);
    return res.json({ success: true });
  });

  app.delete('/api/owner/orders/:logId', async (req, res) => {
    const auth = await verifyOwnerRequest(req);
    if (!auth.ok) {
      return res.status(auth.status).json({ error: auth.error });
    }
    const targetId = typeof req.params.logId === 'string' ? req.params.logId.trim() : '';
    const store = readActivityStore();
    store.orders = store.orders.filter((o) => o.id !== targetId);
    writeActivityStore(store);
    return res.json({ success: true });
  });

  // Owner-only: real server health & integration flags (never exposes keys)
  app.get('/api/owner/health', async (req, res) => {
    const auth = await verifyOwnerRequest(req);
    if (!auth.ok) {
      return res.status(auth.status).json({ error: auth.error });
    }
    const { url: supaUrl, anonKey: supaKey } = getSupabasePublicCreds();
    const geminiKey = cleanEnvVal(process.env.GEMINI_API_KEY);
    const hasGemini = Boolean(geminiKey && geminiKey !== 'MY_GEMINI_API_KEY');
    const hasGithub = Boolean(
      cleanEnvVal(process.env.GITHUB_TOKEN) &&
        cleanEnvVal(process.env.GITHUB_OWNER) &&
        cleanEnvVal(process.env.GITHUB_REPO)
    );
    const hasPhotos = Boolean(
      cleanEnvVal(process.env.PIXABAY_API_KEY) ||
        cleanEnvVal(process.env.UNSPLASH_ACCESS_KEY) ||
        cleanEnvVal(process.env.PEXELS_API_KEY)
    );
    const store = readActivityStore();
    const chats = readChatThreads();
    res.setHeader('Cache-Control', 'no-store');
    return res.json({
      health: {
        hasSupabase: Boolean(supaUrl && supaKey),
        hasGemini,
        hasGithub,
        hasPhotos,
        ownerEmail: getOwnerEmail(),
        totalUsers: store.users.length,
        totalPages: store.pages.length,
        totalOrders: store.orders.length,
        totalChats: chats.length,
        serverTime: new Date().toISOString(),
      },
    });
  });

  // Owner-only: full JSON backup export
  app.get('/api/owner/backup', async (req, res) => {
    const auth = await verifyOwnerRequest(req);
    if (!auth.ok) {
      return res.status(auth.status).json({ error: auth.error });
    }
    const payload = {
      exportedAt: new Date().toISOString(),
      settings: readSiteSettings(),
      activity: readActivityStore(),
      chats: readChatThreads(),
    };
    res.setHeader('Cache-Control', 'no-store');
    return res.json(payload);
  });

  return app;
}

export async function startServer() {
  const app = createApiApp();
  const fetchPublishedSiteHtml = app.locals.fetchPublishedSiteHtml as
    | ((slug: string) => Promise<string | null>)
    | undefined;
  const fetchPublishedSiteData = app.locals.fetchPublishedSiteData as
    | ((slug: string) => Promise<Record<string, unknown> | null>)
    | undefined;
  const injectPublishedDataIntoShell = app.locals.injectPublishedDataIntoShell as
    | ((shell: string, data: Record<string, unknown>) => string)
    | undefined;

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });

    if (fetchPublishedSiteData && injectPublishedDataIntoShell && fetchPublishedSiteHtml) {
      app.get(/^\/([a-zA-Z0-9_-]+)\/?$/, async (req, res, next) => {
        const slug = req.params[0] || '';
        const pageData = await fetchPublishedSiteData(slug);
        if (pageData) {
          try {
            const rawHtml = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf8');
            const transformed = await vite.transformIndexHtml(req.originalUrl, rawHtml);
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            return res.status(200).send(injectPublishedDataIntoShell(transformed, pageData));
          } catch {
            // Fall through to HTML fallback
          }
        }
        const html = await fetchPublishedSiteHtml(slug);
        if (html) {
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          return res.status(200).send(html);
        }
        return next();
      });
    }

    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fetchPublishedSiteData && injectPublishedDataIntoShell && fetchPublishedSiteHtml) {
      app.get(/^\/([a-zA-Z0-9_-]+)\/?$/, async (req, res, next) => {
        const slug = req.params[0] || '';
        const pageData = await fetchPublishedSiteData(slug);
        if (pageData) {
          try {
            const shell = fs.readFileSync(path.join(distPath, 'index.html'), 'utf8');
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            return res.status(200).send(injectPublishedDataIntoShell(shell, pageData));
          } catch {
            // Fall through to HTML fallback
          }
        }
        const html = await fetchPublishedSiteHtml(slug);
        if (html) {
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          return res.status(200).send(html);
        }
        return next();
      });
    }

    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

if (!process.env.VERCEL) {
  startServer();
}
