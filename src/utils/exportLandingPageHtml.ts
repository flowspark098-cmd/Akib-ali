import JSZip from 'jszip';
import { LandingPageData } from '../components/GeneratedEcommerceLandingPage';
import { LandingTemplateId } from '../data/landingTemplates';
import { EMBEDDED_DATES_IMAGE_1, EMBEDDED_DATES_IMAGE_2 } from '../assets/embeddedDatesImages';

function escapeHtml(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getTemplateExportColors(templateId: LandingTemplateId) {
  switch (templateId) {
    case 'spotlight-dark':
      return { border: '#EE4D2D', accent: '#16304B', cta: '#EE4D2D', pageBg: '#FFFFFF', softBg: '#F8FAFC' };
    case 'emerald-split':
      return { border: '#008E48', accent: '#008E48', cta: '#008E48', pageBg: '#FFFFFF', softBg: '#F2FBF5' };
    case 'leaf-curved':
      return { border: '#4B9B16', accent: '#4B9B16', cta: '#F95B0D', pageBg: '#FFFFFF', softBg: '#F5FAEE' };
    case 'emerald-pro':
      return { border: '#008E48', accent: '#008E48', cta: '#DC2626', pageBg: '#FFFFFF', softBg: '#F2FBF5' };
    case 'classic-green':
      return { border: '#00A651', accent: '#00A651', cta: '#E50914', pageBg: '#FFFFFF', softBg: '#F2FBF6' };
    case 'royal-maroon':
    default:
      return { border: '#5B1126', accent: '#5B1126', cta: '#E11D48', pageBg: '#F6F1EE', softBg: '#FBF6F4' };
  }
}

export function generateFullLandingPageHtml(data: LandingPageData): string {
  const templateId: LandingTemplateId = data.templateId || 'royal-maroon';
  const colors = getTemplateExportColors(templateId);

  const showReviews = data.sections?.showReviews ?? false;
  const showPackages = data.sections?.showPackages ?? false;
  const showCheckout = data.sections?.showCheckout ?? true;

  const title = (data.productTitle || '').trim() || 'আপনার প্রিমিয়াম পণ্য';
  const brandName = (data.brandName || '').trim() || 'TRUSTED BD STORE';
  const heroBadgeTag = (data.heroBadgeTag || '').trim() || data.productCategory || '১০০% অরিজিনাল কোয়ালিটি';
  const unitLabel = (data.unitLabel || '').trim() || 'পিস';

  const applyOffer = data.applyOffer !== false;
  const regularPrice = data.regularPrice || 1200;
  const unitPrice = applyOffer ? data.offerPrice || 900 : regularPrice;
  const discountPercent =
    applyOffer && regularPrice > unitPrice
      ? Math.round(((regularPrice - unitPrice) / regularPrice) * 100)
      : 0;
  const insideCharge = data.insideDhakaCharge ?? 60;
  const outsideCharge = data.outsideDhakaCharge ?? 120;

  const packageSummaryText =
    (data.packageSummaryText || '').trim() || `১ ${unitLabel} ${title} — মাত্র ৳${unitPrice} টাকা`;
  const ctaButtonText = (data.ctaButtonText || '').trim() || 'অর্ডার করতে ক্লিক করুন';
  const benefitsHeading = (data.benefitsHeading || '').trim() || `${title} কেন নেবেন?`;
  const benefitsIntroText =
    (data.benefitsIntroText || '').trim() ||
    `${title} তৈরি করা হয়েছে দৈনন্দিন ব্যবহারের সর্বোচ্চ মান ও দীর্ঘস্থায়ী কার্যকারিতা নিশ্চিত করতে। প্রতিটি ব্যাচ সতর্কতার সাথে যাচাই করে প্রিমিয়াম প্যাকেজিংয়ে সারা বাংলাদেশে পৌঁছে দেওয়া হয়।`;
  const whyChooseHeading = (data.whyChooseHeading || '').trim() || 'আমাদের কাছ থেকে কেন কিনবেন?';
  const checkoutHeading =
    (data.checkoutHeading || '').trim() || 'অর্ডার করতে নিচের ফর্মটি সঠিকভাবে পূরণ করুন';
  const whatsappNumber = (data.whatsappNumber || '').trim() || '01869721691';
  const cleanWaDigits = whatsappNumber.replace(/\D/g, '');
  const waHref = `https://wa.me/${cleanWaDigits.startsWith('0') ? `88${cleanWaDigits}` : cleanWaDigits}`;
  const daysStart = data.countdownDays ?? 0;
  const hoursStart = data.countdownHours ?? 11;

  const parsedBenefits = (data.keyBenefits || '')
    .split('\n')
    .map((line) => line.replace(/^[•\-*]\s*/, '').trim())
    .filter(Boolean);

  const benefitsList =
    parsedBenefits.length > 0
      ? parsedBenefits
      : [
          `${title} — ১০০% অরিজিনাল ও প্রিমিয়াম মানের নিশ্চয়তা।`,
          'অভিজ্ঞ টিম দ্বারা যাচাইকৃত ও সুরক্ষিত প্যাকেজিংয়ে ডেলিভারি।',
          'সারা বাংলাদেশে ২৪–৭২ ঘণ্টার মধ্যে দ্রুত হোম ডেলিভারি সুবিধা।',
          'পণ্য হাতে পেয়ে দেখে ও যাচাই করে মূল্য পরিশোধের সুযোগ।',
          'সেরা দামে সর্বোচ্চ গুণগত মান ও কাস্টমার সাপোর্ট।',
          'যেকোনো সমস্যায় সহজ রিটার্ন ও রিপ্লেসমেন্ট গ্যারান্টি।',
        ];

  const parsedWhyChoose = (data.whyChoosePoints || '')
    .split('\n')
    .map((line) => line.replace(/^[•\-*]\s*/, '').trim())
    .filter(Boolean);

  const whyChooseList =
    parsedWhyChoose.length > 0
      ? parsedWhyChoose
      : [
          `${brandName} থেকে পাচ্ছেন শতভাগ আসল ও বাছাইকৃত পণ্য`,
          'অর্ডার করতে কোনো অগ্রিম পেমেন্টের প্রয়োজন নেই',
          'সারা বাংলাদেশে ক্যাশ অন হোম ডেলিভারি সুবিধা',
          'পণ্য হাতে পাওয়ার পর দেখে বুঝে রিসিভ করার সুযোগ',
          'আমাদের কথা অনুযায়ী পণ্য না পেলে সাথে সাথে রিটার্ন সুবিধা',
        ];

  const resolveImg = (raw: string | undefined, fallbackEmbedded: string) => {
    if (!raw) return fallbackEmbedded;
    if (raw.startsWith('data:')) return raw;
    if (typeof window !== 'undefined' && raw.startsWith('/')) {
      return `${window.location.origin}${raw}`;
    }
    return raw;
  };

  const rawImgs = (data.productImages || []).filter(Boolean);
  const img1 = resolveImg(rawImgs[0], EMBEDDED_DATES_IMAGE_1);
  const img2 = resolveImg(rawImgs[1] || rawImgs[0], EMBEDDED_DATES_IMAGE_2);

  const orderPrefix =
    (data.customSlug || 'ORD')
      .replace(/[^a-zA-Z0-9]/g, '')
      .slice(0, 4)
      .toUpperCase() || 'ORD';

  const enabledPayments = data.paymentMethods || { bkash: true, nagad: true, cod: true };

  // OPTIONAL SECTION 1: Customer Reviews
  const optionalReviewsDarkHtml = (bgColor: string) =>
    showReviews
      ? `
      <section style="background:${bgColor};color:#fff;padding:52px 16px;">
        <div class="container" style="text-align:center;">
          <h3 style="font-size:24px;font-weight:900;margin-bottom:22px;">সম্মানিত কাস্টমার রিভিউ ও অভিজ্ঞতা</h3>
          <div class="grid-3" style="text-align:left;">
            <div style="background:#111827;border-radius:12px;padding:18px;border:1px solid rgba(255,255,255,0.2);"><div style="color:#fcd34d;font-size:12px;margin-bottom:6px;">★★★★★ ঢাকা</div><p style="font-size:12px;line-height:1.6;">“${escapeHtml(title)} ব্যবহার করে অনেক উপকার পেয়েছি।”</p><strong style="font-size:11px;display:block;margin-top:10px;">— মাহমুদুল হাসান</strong></div>
            <div style="background:#111827;border-radius:12px;padding:18px;border:1px solid rgba(255,255,255,0.2);"><div style="color:#fcd34d;font-size:12px;margin-bottom:6px;">★★★★★ চট্টগ্রাম</div><p style="font-size:12px;line-height:1.6;">“একদম আসল পণ্য পেয়েছি। ক্যাশ অন ডেলিভারিতে নিয়েছি।”</p><strong style="font-size:11px;display:block;margin-top:10px;">— নুসরাত জাহান</strong></div>
            <div style="background:#111827;border-radius:12px;padding:18px;border:1px solid rgba(255,255,255,0.2);"><div style="color:#fcd34d;font-size:12px;margin-bottom:6px;">★★★★★ সিলেট</div><p style="font-size:12px;line-height:1.6;">“${escapeHtml(brandName)} এর মান ও ডেলিভারি দুটোই সেরা।”</p><strong style="font-size:11px;display:block;margin-top:10px;">— রফিকুল ইসলাম</strong></div>
          </div>
        </div>
      </section>`
      : '';

  const optionalReviewsLightHtml = showReviews
    ? `
    <section style="background:#fff;padding:48px 16px;border-top:1px solid #f1f5f9;">
      <div class="container" style="text-align:center;">
        <h2 style="font-size:24px;font-weight:900;margin-bottom:22px;">সম্মানিত কাস্টমার রিভিউ ও অভিজ্ঞতা</h2>
        <div class="grid-3" style="text-align:left;">
          <div style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:12px;padding:16px;"><div style="color:#f59e0b;font-size:12px;margin-bottom:6px;">★★★★★ ভেরিফায়েড ক্রেতা</div><p style="font-size:12px;color:#374151;">“${escapeHtml(title)} ব্যবহার করে সত্যিই দারুণ অভিজ্ঞতা পেয়েছি।”</p><strong style="font-size:11px;display:block;margin-top:8px;">— মাহমুদুল হাসান, ঢাকা</strong></div>
          <div style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:12px;padding:16px;"><div style="color:#f59e0b;font-size:12px;margin-bottom:6px;">★★★★★ ক্যাশ অন ডেলিভারি</div><p style="font-size:12px;color:#374151;">“একদম আসল পণ্য পেয়েছি। হাতে পেয়ে দেখে তারপর টাকা দিয়েছি।”</p><strong style="font-size:11px;display:block;margin-top:8px;">— নুসরাত জাহান, চট্টগ্রাম</strong></div>
          <div style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:12px;padding:16px;"><div style="color:#f59e0b;font-size:12px;margin-bottom:6px;">★★★★★ রিপিট কাস্টমার</div><p style="font-size:12px;color:#374151;">“${escapeHtml(brandName)} এর মান ও ডেলিভারি গতি দুটোই প্রশংসনীয়।”</p><strong style="font-size:11px;display:block;margin-top:8px;">— রফিকুল ইসলাম, সিলেট</strong></div>
        </div>
      </div>
    </section>`
    : '';

  // OPTIONAL SECTION 2: Packages
  const optionalPackagesHtml = showPackages
    ? `
    <section style="background:${colors.softBg};padding:48px 16px;">
      <div class="container" style="text-align:center;">
        <h2 style="font-size:26px;font-weight:900;color:#111827;margin-bottom:6px;">আপনার পছন্দের প্যাকেজটি বেছে নিন</h2>
        <p style="font-size:13px;color:#4b5563;margin-bottom:24px;">যেকোনো প্যাকেজে ক্লিক করলেই পরিমাণ সেট হয়ে যাবে</p>
        <div class="grid-3" style="text-align:left;">
          ${[
            { qty: 1, name: `১ ${unitLabel} স্ট্যান্ডার্ড প্যাক`, tag: 'রেগুলার অফার', desc: `১ ${unitLabel} ${title} + প্রিমিয়াম প্যাকেজিং`, price: unitPrice, old: regularPrice },
            { qty: 2, name: `২ ${unitLabel} জনপ্রিয় কম্বো`, tag: 'সবচেয়ে বেশি বিক্রিত', desc: `২ ${unitLabel} ${title} + প্রায়োরিটি ফাস্ট ডেলিভারি`, price: unitPrice * 2, old: regularPrice * 2 },
            { qty: 3, name: `৩ ${unitLabel} ফ্যামিলি প্যাক`, tag: 'সর্বোচ্চ সাশ্রয়ী', desc: `৩ ${unitLabel} ${title} + গিফট-রেডি সুরক্ষিত বক্স`, price: unitPrice * 3, old: regularPrice * 3 },
          ]
            .map(
              (p) => `
            <div style="background:#fff;border:2px solid ${p.qty === 2 ? colors.accent : '#e5e7eb'};border-radius:14px;padding:20px;display:flex;flex-direction:column;justify-content:space-between;">
              <div>
                <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:800;margin-bottom:8px;">
                  <span style="color:${colors.accent};">${p.tag}</span>
                  ${discountPercent > 0 ? `<span style="color:#e11d48;">-${discountPercent}% ছাড়</span>` : ''}
                </div>
                <h3 style="font-size:16px;font-weight:900;margin-bottom:6px;">${escapeHtml(p.name)}</h3>
                <p style="font-size:12px;color:#4b5563;margin-bottom:12px;">${escapeHtml(p.desc)}</p>
                <div style="margin-bottom:14px;">
                  <strong style="font-size:24px;color:${colors.accent};">৳${p.price}</strong>
                  ${applyOffer && p.old > p.price ? `<s style="color:#9ca3af;font-size:13px;margin-left:6px;">৳${p.old}</s>` : ''}
                </div>
              </div>
              <button type="button" onclick="selectPackageAndScroll(${p.qty})" class="btn-main" style="width:100%;background:${colors.cta};color:#fff;font-size:12px;">এই প্যাকেজটি নিন</button>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    </section>`
    : '';

  // Build template-specific body markup faithfully matching the 6 designs
  let bodySectionsHtml = '';

  if (templateId === 'spotlight-dark') {
    bodySectionsHtml = `
      <section style="position:relative;background:#171717;color:#fff;padding:96px 16px;text-align:center;overflow:hidden;">
        <img src="${img1}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0.35;">
        <div style="position:relative;z-index:2;max-width:720px;margin:0 auto;">
          <h1 style="font-size:36px;font-weight:900;margin-bottom:14px;">${escapeHtml(title)}</h1>
          <p style="font-size:14px;color:#e5e7eb;margin-bottom:22px;">${escapeHtml(packageSummaryText)}</p>
          <button onclick="scrollToCheckout()" class="btn-main" style="background:#EE4D2D;color:#fff;">${escapeHtml(ctaButtonText)}</button>
        </div>
      </section>
      <div class="container" style="padding:48px 16px;text-align:center;">
        <div style="background:#F7D02C;color:#111;font-weight:800;font-size:14px;padding:16px 20px;border-radius:8px;margin-bottom:14px;">${escapeHtml(benefitsIntroText)}</div>
        <p style="color:#EE4D2D;font-weight:700;font-size:13px;margin-bottom:22px;">${escapeHtml(heroBadgeTag)}</p>
        <div style="max-width:640px;margin:0 auto 24px auto;border:1px solid #e5e7eb;border-radius:14px;padding:10px;background:#f9fafb;"><img src="${img1}" style="width:100%;height:360px;object-fit:cover;border-radius:10px;display:block;" alt=""></div>
        <button onclick="scrollToCheckout()" class="btn-main" style="background:#EE4D2D;color:#fff;">${escapeHtml(ctaButtonText)}</button>
      </div>
      ${optionalReviewsLightHtml}
      <section style="position:relative;background:#171717;color:#fff;padding:64px 16px;text-align:center;overflow:hidden;">
        <img src="${img2}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0.2;">
        <div style="position:relative;z-index:2;max-width:680px;margin:0 auto;">
          <h2 style="font-size:26px;font-weight:900;margin-bottom:20px;">${escapeHtml(benefitsHeading)}</h2>
          <div style="text-align:left;margin-bottom:24px;">
            ${benefitsList.map((b) => `<div style="margin-bottom:10px;font-size:14px;"><span style="color:#F7D02C;font-weight:900;margin-right:8px;">•</span>${escapeHtml(b)}</div>`).join('')}
          </div>
          <button onclick="scrollToCheckout()" class="btn-main" style="background:#EE4D2D;color:#fff;">${escapeHtml(ctaButtonText)}</button>
        </div>
      </section>
      <div class="container" style="max-width:740px;padding:52px 16px;text-align:center;">
        <div style="border:2px solid #e5e7eb;border-radius:14px;padding:8px;margin-bottom:22px;"><img src="${img2}" style="width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:10px;display:block;" alt=""></div>
        <div style="background:#16304B;color:#fff;border-radius:12px;padding:26px;text-align:left;margin-bottom:22px;">
          <h3 style="color:#F7D02C;text-align:center;font-weight:900;margin-bottom:14px;">${escapeHtml(whyChooseHeading)}</h3>
          ${whyChooseList.map((w) => `<div style="margin-bottom:8px;font-size:13px;"><span style="color:#F7D02C;margin-right:6px;">✓</span>${escapeHtml(w)}</div>`).join('')}
        </div>
        <button onclick="scrollToCheckout()" class="btn-main" style="background:#EE4D2D;color:#fff;">${escapeHtml(ctaButtonText)}</button>
      </div>
      ${optionalPackagesHtml}
      <section id="hotline-target" style="background:#000;color:#fff;padding:48px 16px;text-align:center;">
        ${applyOffer ? `<div style="font-size:22px;font-weight:800;">রেগুলার প্রাইস <s style="color:#ef4444;">${regularPrice}</s> টাকা</div>` : ''}
        <div style="font-size:32px;font-weight:900;margin:8px 0;">${applyOffer ? 'অফার প্রাইস' : 'মূল্য'} <span style="color:#F7D02C;">${unitPrice}/=</span> টাকা</div>
        <div style="font-size:13px;color:#d4d4d4;">(সীমিত সময়ের জন্য) · ${escapeHtml(packageSummaryText)} · হটলাইন: ${escapeHtml(whatsappNumber)}</div>
      </section>
    `;
  } else if (templateId === 'emerald-split' || templateId === 'emerald-pro') {
    const isPro = templateId === 'emerald-pro';
    const ctaBg = isPro ? '#DC2626' : '#008E48';
    bodySectionsHtml = `
      <div style="background:#fff;border-bottom:1px solid #e5e7eb;padding:12px 16px;">
        <div class="container" style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
          <button onclick="scrollToCheckout()" class="btn-main" style="background:#DC2626;color:#fff;padding:8px 16px;font-size:12px;">${escapeHtml(ctaButtonText)} ✚</button>
          <div style="font-family:monospace;font-weight:900;font-size:16px;"><span id="days-val">0${daysStart}</span> : <span id="hours-val">${String(hoursStart).padStart(2, '0')}</span> : <span id="mins-val">57</span> : <span id="secs-val">52</span></div>
        </div>
      </div>
      <section style="background:linear-gradient(180deg,#008E48,#00773C);color:#fff;padding:56px 16px;text-align:center;">
        <div class="container" style="max-width:780px;">
          <h1 style="font-size:36px;font-weight:900;margin-bottom:12px;">${escapeHtml(title)}</h1>
          <p style="font-size:14px;color:#ecfdf5;margin-bottom:28px;line-height:1.7;">${escapeHtml(benefitsIntroText)}</p>
          <div style="background:linear-gradient(135deg,#F1FBF5,#D1F0DD);color:#111;border-radius:16px;padding:28px;margin-bottom:24px;">
            <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:800;color:#008E48;margin-bottom:12px;"><span>${escapeHtml(brandName)}</span><span>${escapeHtml(heroBadgeTag)}</span></div>
            <h2 style="font-size:22px;font-weight:900;margin-bottom:18px;">${escapeHtml(benefitsHeading)}</h2>
            <div class="split-2">
              <div style="border:1px solid rgba(0,142,72,0.4);background:#fff;border-radius:10px;padding:16px;text-align:left;">
                ${benefitsList.slice(0, 6).map((b) => `<div style="font-size:13px;font-weight:700;margin-bottom:9px;"><span style="color:#008E48;margin-right:6px;">✓</span>${escapeHtml(b)}</div>`).join('')}
              </div>
              <div>
                <img src="${img1}" style="width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:10px;" alt="">
              </div>
            </div>
          </div>
          <div style="color:#fde68a;font-weight:800;margin-bottom:12px;font-size:16px;">${escapeHtml(packageSummaryText)}</div>
          <button onclick="scrollToCheckout()" class="btn-main" style="background:#006B36;color:#fff;border:2px solid #fff;">${escapeHtml(ctaButtonText)}</button>
        </div>
      </section>
      <div class="container" style="padding:56px 16px;">
        <div style="border:1px solid #e5e7eb;border-radius:16px;padding:32px;position:relative;background:#fff;">
          <div style="background:#008E48;color:#fff;display:inline-block;padding:6px 24px;border-radius:999px;font-weight:900;font-size:13px;margin-bottom:20px;">${escapeHtml(whyChooseHeading)}</div>
          <div class="split-2">
            <div style="text-align:left;">
              ${(isPro ? whyChooseList : benefitsList).map((b) => `<div style="font-size:13px;font-weight:600;margin-bottom:10px;"><span style="color:#008E48;font-weight:900;margin-right:6px;">✓✓</span>${escapeHtml(b)}</div>`).join('')}
            </div>
            <div style="background:#F3FAEB;border:1px solid #c7e4a6;border-radius:12px;padding:18px;text-align:center;">
              <img src="${img2}" style="width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:8px;margin-bottom:12px;" alt="">
              <strong style="font-size:14px;">${applyOffer ? `অফার মূল্য: ৳${unitPrice} (রেগুলার ৳${regularPrice})` : `মূল্য: ৳${unitPrice}`}</strong>
            </div>
          </div>
          <div style="text-align:center;margin-top:24px;"><button onclick="scrollToCheckout()" class="btn-main" style="background:${ctaBg};color:#fff;">${escapeHtml(ctaButtonText)}</button></div>
        </div>
      </div>
      ${optionalReviewsDarkHtml('#008E48')}
      ${optionalPackagesHtml}
      <section id="hotline-target" style="background:#008E48;color:#fff;padding:32px 16px;text-align:center;">
        <h3 style="font-size:20px;font-weight:900;margin-bottom:12px;">যেকোনো প্রয়োজনে সরাসরি কল করুন</h3>
        <a href="tel:${escapeHtml(whatsappNumber)}" class="btn-main" style="background:#fff;color:#008E48;">📞 ${escapeHtml(whatsappNumber)}</a>
      </section>
    `;
  } else if (templateId === 'leaf-curved') {
    bodySectionsHtml = `
      <section style="position:relative;background:#4B9B16;color:#fff;padding:44px 16px 88px 16px;text-align:center;">
        <div style="max-width:680px;margin:0 auto;">
          <div style="display:inline-block;background:#fff;color:#4B9B16;font-weight:900;font-size:12px;padding:6px 16px;border-radius:6px;margin-bottom:16px;">${escapeHtml(brandName)}</div>
          <h1 style="font-size:36px;font-weight:900;color:#FDE047;margin-bottom:12px;">${escapeHtml(title)}</h1>
          <p style="font-size:14px;margin-bottom:22px;line-height:1.7;">${escapeHtml(benefitsIntroText)}</p>
          <button onclick="scrollToCheckout()" class="btn-main" style="background:#F95B0D;color:#fff;">${escapeHtml(ctaButtonText)}</button>
        </div>
        <div style="position:absolute;bottom:0;left:0;width:100%;overflow:hidden;line-height:0;"><svg viewBox="0 0 1440 70" preserveAspectRatio="none" style="width:100%;height:54px;display:block;" fill="#FFFFFF"><path d="M0,10 Q720,90 1440,10 L1440,70 L0,70 Z" /></svg></div>
      </section>
      <div class="container" style="max-width:680px;padding:24px 16px 42px 16px;text-align:center;">
        <img src="${img1}" style="width:100%;max-width:480px;aspect-ratio:4/3;object-fit:cover;border-radius:14px;box-shadow:0 8px 24px rgba(0,0,0,0.12);margin-bottom:16px;" alt="">
        <p style="font-size:18px;font-weight:800;color:#3B7C11;margin-bottom:16px;">${escapeHtml(packageSummaryText)}</p>
        <button onclick="scrollToCheckout()" class="btn-main" style="background:#F95B0D;color:#fff;width:100%;max-width:440px;">${escapeHtml(ctaButtonText)}</button>
      </div>
      <div class="container" style="padding:44px 16px;">
        <h2 style="text-align:center;font-size:26px;font-weight:900;color:#4B9B16;margin-bottom:26px;">${escapeHtml(benefitsHeading)}</h2>
        <div class="split-2">
          <div><img src="${img2}" style="width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:14px;border:1px solid #e5e7eb;" alt=""></div>
          <div>
            ${benefitsList.map((b) => `<div style="border-bottom:1px dashed #e5e7eb;padding-bottom:10px;margin-bottom:12px;font-size:13px;font-weight:600;"><span style="color:#4B9B16;font-weight:900;margin-right:6px;">✓</span>${escapeHtml(b)}</div>`).join('')}
            <button onclick="scrollToCheckout()" class="btn-main" style="background:#F95B0D;color:#fff;width:100%;margin-top:10px;">${escapeHtml(ctaButtonText)}</button>
          </div>
        </div>
      </div>
      <section style="background:#4B9B16;color:#fff;padding:52px 16px;">
        <div style="max-width:760px;margin:0 auto;">
          <h2 style="text-align:center;font-size:26px;font-weight:900;margin-bottom:22px;">${escapeHtml(whyChooseHeading)}</h2>
          <div style="border-top:1px solid rgba(255,255,255,0.25);">
            ${whyChooseList.map((w) => `<div style="padding:14px 0;border-bottom:1px solid rgba(255,255,255,0.25);font-size:14px;font-weight:600;">✓ ${escapeHtml(w)}</div>`).join('')}
          </div>
          <div style="text-align:center;margin-top:24px;"><button onclick="scrollToCheckout()" class="btn-main" style="background:#F95B0D;color:#fff;width:100%;max-width:440px;">${escapeHtml(ctaButtonText)}</button></div>
        </div>
      </section>
      ${optionalReviewsLightHtml}
      ${optionalPackagesHtml}
      <div style="max-width:680px;margin:36px auto;padding:0 16px;">
        <div style="border:2px solid #fda4af;border-radius:10px;padding:22px;text-align:center;">
          <div style="font-size:22px;font-weight:900;color:#3B7C11;">${escapeHtml(packageSummaryText)}</div>
          <div style="font-size:13px;font-weight:700;color:#e11d48;margin-top:6px;">${applyOffer ? `রেগুলার ৳${regularPrice} · অফার মূল্য ৳${unitPrice}` : `মূল্য ৳${unitPrice}`}</div>
        </div>
      </div>
      <section id="hotline-target" style="background:#4B9B16;color:#fff;padding:28px 16px;text-align:center;">
        <h3 style="font-size:20px;font-weight:900;margin-bottom:12px;">ফোনে অর্ডার করুন অথবা প্রয়োজনে কল করুন</h3>
        <a href="tel:${escapeHtml(whatsappNumber)}" class="btn-main" style="background:#F95B0D;color:#fff;">📞 ${escapeHtml(whatsappNumber)}</a>
      </section>
    `;
  } else if (templateId === 'classic-green') {
    bodySectionsHtml = `
      <div class="container" style="max-width:850px;padding:34px 16px;text-align:center;">
        <h1 style="font-size:36px;font-weight:900;color:#00A651;margin-bottom:18px;">${escapeHtml(title)}</h1>
        <div style="border:3px solid #00A651;padding:5px;background:#fff;margin-bottom:22px;"><img src="${img1}" style="width:100%;height:400px;object-fit:cover;display:block;" alt=""></div>
        <div style="display:flex;justify-content:center;gap:12px;margin-bottom:20px;font-variant-numeric:tabular-nums;">
          <div style="background:#00A651;color:#fff;width:82px;padding:12px 4px;border-radius:8px;"><div id="days-val" style="font-size:26px;font-weight:900;">${daysStart}</div><div style="font-size:11px;">Days</div></div>
          <div style="background:#00A651;color:#fff;width:82px;padding:12px 4px;border-radius:8px;"><div id="hours-val" style="font-size:26px;font-weight:900;">${String(hoursStart).padStart(2, '0')}</div><div style="font-size:11px;">Hours</div></div>
          <div style="background:#00A651;color:#fff;width:82px;padding:12px 4px;border-radius:8px;"><div id="mins-val" style="font-size:26px;font-weight:900;">57</div><div style="font-size:11px;">Minutes</div></div>
          <div style="background:#00A651;color:#fff;width:82px;padding:12px 4px;border-radius:8px;"><div id="secs-val" style="font-size:26px;font-weight:900;">52</div><div style="font-size:11px;">Seconds</div></div>
        </div>
        <div style="font-size:20px;font-weight:800;margin-bottom:18px;">
          ${applyOffer ? `<span style="margin-right:16px;">রেগুলার মূল্য <s style="color:#dc2626;">${regularPrice}</s></span>` : ''}
          <span>${applyOffer ? 'বর্তমান ডিসকাউন্ট মূল্য' : 'মূল্য'} <span style="border:2px solid #E50914;color:#E50914;border-radius:999px;padding:2px 14px;">${unitPrice}</span> <span style="color:#00A651;">টাকা</span></span>
        </div>
        <button onclick="scrollToCheckout()" class="btn-main" style="background:#E50914;color:#fff;">🛒 ${escapeHtml(ctaButtonText)}</button>
      </div>
      <div style="background:#00A651;color:#fff;padding:16px;text-align:center;font-size:22px;font-weight:900;">${escapeHtml(benefitsHeading)}</div>
      <div class="container" style="max-width:850px;padding:30px 16px;">
        <p style="text-align:center;color:#E50914;font-weight:700;margin-bottom:18px;line-height:1.7;">${escapeHtml(benefitsIntroText)}</p>
        ${benefitsList.map((b) => `<div style="margin-bottom:12px;font-size:14px;"><span style="color:#00A651;font-weight:900;margin-right:8px;">✓✓</span>${escapeHtml(b)}</div>`).join('')}
        <div style="text-align:center;color:#00A651;font-size:26px;font-weight:900;margin:22px 0;">${escapeHtml(packageSummaryText)}</div>
        <div style="text-align:center;"><button onclick="scrollToCheckout()" class="btn-main" style="background:#E50914;color:#fff;">🛒 ${escapeHtml(ctaButtonText)}</button></div>
      </div>
      <div style="background:#00A651;color:#fff;padding:16px;text-align:center;font-size:22px;font-weight:900;">${escapeHtml(whyChooseHeading)}</div>
      <div class="container" style="max-width:850px;padding:30px 16px;">
        ${whyChooseList.map((w) => `<div style="margin-bottom:12px;font-size:14px;font-weight:700;"><span style="color:#00A651;margin-right:8px;">➔</span>${escapeHtml(w)}</div>`).join('')}
        <div style="border:3px solid #00A651;padding:5px;background:#fff;margin-top:22px;"><img src="${img2}" style="width:100%;height:400px;object-fit:cover;display:block;" alt=""></div>
      </div>
      ${optionalReviewsLightHtml}
      ${optionalPackagesHtml}
      <div id="hotline-target" style="background:#00A651;color:#fff;padding:18px;text-align:center;font-size:22px;font-weight:900;">যে কোন প্রয়োজনে যোগাযোগ করুন ${escapeHtml(whatsappNumber)}</div>
    `;
  } else {
    // TEMPLATE 6: royal-maroon
    bodySectionsHtml = `
      <header style="background:#fff;border-bottom:1px solid #f0f0f0;padding:14px 16px;">
        <div class="container" style="display:flex;justify-content:space-between;align-items:center;">
          <strong style="color:#5B1126;text-transform:uppercase;font-size:14px;">✦ ${escapeHtml(brandName)}</strong>
          <a href="tel:${escapeHtml(whatsappNumber)}" style="background:#5B1126;color:#fff;padding:6px 14px;border-radius:6px;font-size:12px;font-weight:700;">Contact us</a>
        </div>
      </header>
      <section style="background:#5B1126;color:#fff;padding:64px 16px;">
        <div class="container">
          <div class="split-2">
            <div>
              <h1 style="font-size:36px;font-weight:900;color:#FCD34D;margin-bottom:14px;">${escapeHtml(title)}</h1>
              <p style="font-size:14px;color:#ffe4e6;margin-bottom:18px;line-height:1.7;">${escapeHtml(benefitsIntroText)}</p>
              <div style="margin-bottom:20px;font-weight:900;">
                ${applyOffer ? `<s style="color:#fda4af;margin-right:10px;">রেগুলার ৳${regularPrice}</s>` : ''}
                <span style="color:#FCD34D;font-size:22px;">অফার মূল্য: ৳${unitPrice} টাকা</span>
              </div>
              <button onclick="scrollToCheckout()" class="btn-main" style="background:#E11D48;color:#fff;border-radius:999px;">${escapeHtml(ctaButtonText)}</button>
            </div>
            <div><img src="${img1}" style="width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:14px;border:2px solid rgba(252,211,77,0.5);" alt=""></div>
          </div>
        </div>
      </section>
      <div class="container" style="padding:56px 16px;">
        <div style="text-align:center;margin-bottom:28px;">
          <h2 style="font-size:28px;font-weight:900;color:#5B1126;">${escapeHtml(benefitsHeading)}</h2>
          <p style="font-size:13px;color:#525252;">${escapeHtml(heroBadgeTag)}</p>
        </div>
        <div class="split-2">
          <div style="border:2px solid #5B1126;border-radius:12px;padding:6px;"><img src="${img2}" style="width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:8px;display:block;" alt=""></div>
          <div>
            ${benefitsList.map((b) => `<div style="margin-bottom:12px;font-size:14px;font-weight:600;"><span style="color:#5B1126;font-weight:900;margin-right:8px;">✓</span>${escapeHtml(b)}</div>`).join('')}
            <button onclick="scrollToCheckout()" class="btn-main" style="background:#E11D48;color:#fff;margin-top:14px;">${escapeHtml(ctaButtonText)}</button>
          </div>
        </div>
      </div>
      <section style="background:#5B1126;color:#fff;padding:56px 16px;">
        <div class="container">
          <h2 style="text-align:center;font-size:28px;font-weight:900;color:#FCD34D;margin-bottom:24px;">আমরা VS অন্যরা</h2>
          <div class="split-2">
            <div style="border:1px solid #FCD34D;border-radius:10px;padding:24px;background:#460D1E;">
              <h3 style="color:#FCD34D;text-align:center;margin-bottom:14px;font-weight:900;">আমাদের ${escapeHtml(title)}</h3>
              ${whyChooseList.map((w) => `<div style="font-size:13px;margin-bottom:10px;">● ${escapeHtml(w)}</div>`).join('')}
            </div>
            <div style="border:1px solid rgba(252,211,77,0.5);border-radius:10px;padding:24px;background:rgba(70,13,30,0.65);">
              <h3 style="color:#fecdd3;text-align:center;margin-bottom:14px;font-weight:900;">বাজারের সাধারণ পণ্য</h3>
              <div style="font-size:13px;margin-bottom:10px;">✕ নকল বা নিম্নমানের ঝুঁকি থাকে</div>
              <div style="font-size:13px;margin-bottom:10px;">✕ অগ্রিম টাকা ছাড়া অর্ডার নেওয়া হয় না</div>
              <div style="font-size:13px;margin-bottom:10px;">✕ সমস্যা হলে রিটার্ন সাপোর্ট পাওয়া যায় না</div>
            </div>
          </div>
        </div>
      </section>
      ${optionalReviewsDarkHtml('#5B1126')}
      ${optionalPackagesHtml}
      <div id="hotline-target" style="background:#F6F1EE;padding:42px 16px 14px 16px;">
        <div style="max-width:680px;margin:0 auto;background:#5B1126;border:2px solid #FCD34D;border-radius:12px;padding:26px;text-align:center;color:#fff;">
          <h3 style="font-size:20px;font-weight:900;margin-bottom:12px;">ফোনে অর্ডার করুন অথবা প্রয়োজনে কল করুন</h3>
          <a href="tel:${escapeHtml(whatsappNumber)}" style="display:inline-block;background:#fff;color:#5B1126;font-weight:900;font-size:13px;padding:8px 20px;border-radius:999px;">📞 ফোন করুন: ${escapeHtml(whatsappNumber)}</a>
        </div>
      </div>
    `;
  }

  const checkoutSectionHtml = showCheckout
    ? `
  <div class="checkout-wrap">
    <div id="checkout-form-container" class="checkout-box">
      <h3 class="checkout-title">${escapeHtml(checkoutHeading)}</h3>
      <form id="orderForm" onsubmit="processOrder(event)">
        <div class="form-grid">
          <div>
            <h4 style="font-size:15px;font-weight:800;margin-bottom:14px;">Billing details</h4>
            <div class="form-group">
              <label>আপনার নাম *</label>
              <input type="text" id="custName" required placeholder="আপনার পুরো নাম লিখুন" class="form-input">
            </div>
            <div class="form-group">
              <label>ডেলিভারি এলাকা *</label>
              <select id="deliveryArea" onchange="updateDisplay()" class="form-input">
                <option value="inside">ঢাকার ভিতরে (${insideCharge === 0 ? 'ফ্রি ডেলিভারি' : `৳${insideCharge}`})</option>
                <option value="outside">ঢাকার বাইরে (${outsideCharge === 0 ? 'ফ্রি ডেলিভারি' : `৳${outsideCharge}`})</option>
              </select>
            </div>
            <div class="form-group">
              <label>আপনার সম্পূর্ণ ঠিকানা *</label>
              <input type="text" id="custAddress" required placeholder="বাড়ি নং, রোড নং, থানা ও জেলা" class="form-input">
            </div>
            <div class="form-group">
              <label>আপনার মোবাইল নাম্বার *</label>
              <input type="tel" id="custPhone" required placeholder="01XXXXXXXXX" class="form-input">
            </div>
            <div>
              <h5 style="font-size:13px;font-weight:700;">Your Products</h5>
              <div class="cart-item-row">
                <div style="display:flex;align-items:center;gap:8px;">
                  <img src="${img1}" style="width:36px;height:36px;object-fit:cover;border-radius:4px;" alt="">
                  <span>${escapeHtml(title)} × <span id="cart-qty-text">1</span> ${escapeHtml(unitLabel)}</span>
                </div>
                <div style="display:flex;align-items:center;gap:8px;">
                  <div class="qty-control">
                    <button type="button" class="qty-btn" onclick="adjustQty(-1)">-</button>
                    <span id="qty-disp" class="qty-val">1</span>
                    <button type="button" class="qty-btn" onclick="adjustQty(1)">+</button>
                  </div>
                  <strong id="cart-item-total">৳${unitPrice}</strong>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 style="font-size:15px;font-weight:800;margin-bottom:14px;">Your order</h4>
            <div class="order-table">
              <div class="order-row" style="font-weight:700;border-bottom:1px solid #e5e7eb;padding-bottom:6px;">
                <span>Product</span><span>Subtotal</span>
              </div>
              <div class="order-row">
                <span>${escapeHtml(title)} × <span id="order-qty-text">1</span> ${escapeHtml(unitLabel)}</span>
                <span id="order-subtotal-text">৳${unitPrice}</span>
              </div>
              <div class="order-row">
                <span>ডেলিভারি চার্জ</span>
                <span id="order-delivery-val">${insideCharge === 0 ? 'ফ্রি' : `৳${insideCharge}`}</span>
              </div>
              <div class="order-row bold" style="font-size:15px;">
                <span>Total</span>
                <span id="order-grand-total" style="color:${colors.accent}">৳${unitPrice + insideCharge}.00</span>
              </div>
            </div>

            ${enabledPayments.cod ? `<div class="payment-box"><label style="display:flex;align-items:center;gap:8px;font-weight:700;"><input type="radio" name="pay" value="COD" checked> ক্যাশ অন ডেলিভারি (Cash on Delivery)</label></div>` : ''}
            ${enabledPayments.bkash ? `<div class="payment-box"><label style="display:flex;align-items:center;gap:8px;font-weight:700;"><input type="radio" name="pay" value="bKash" ${!enabledPayments.cod ? 'checked' : ''}> bKash Payment</label></div>` : ''}
            ${enabledPayments.nagad ? `<div class="payment-box"><label style="display:flex;align-items:center;gap:8px;font-weight:700;"><input type="radio" name="pay" value="Nagad" ${!enabledPayments.cod && !enabledPayments.bkash ? 'checked' : ''}> Nagad Payment</label></div>` : ''}

            <button type="submit" class="submit-order-btn">
              🔒 অর্ডার করুন — ৳<span id="btn-total-val">${unitPrice + insideCharge}</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  </div>`
    : '';

  return `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>${escapeHtml(title)} | ${escapeHtml(brandName)}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Hind Siliguri", "Noto Sans Bengali", sans-serif;
      background-color: ${colors.pageBg};
      color: #171717;
      line-height: 1.55;
      -webkit-font-smoothing: antialiased;
    }
    a { text-decoration: none; color: inherit; }
    button, input, textarea, select { font-family: inherit; }
    .container { max-width: 980px; margin: 0 auto; }
    .btn-main { border: none; padding: 12px 28px; border-radius: 8px; font-weight: 900; font-size: 14px; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
    .split-2 { display: grid; grid-template-columns: 1fr; gap: 24px; align-items: center; }
    @media (min-width: 768px) { .split-2 { grid-template-columns: 1fr 1fr; } }
    .grid-3 { display: grid; grid-template-columns: 1fr; gap: 14px; }
    @media (min-width: 768px) { .grid-3 { grid-template-columns: repeat(3, 1fr); } }
    .checkout-wrap { max-width: 920px; margin: 36px auto; padding: 0 16px 76px 16px; }
    .checkout-box { border: 2px solid ${colors.border}; border-radius: 16px; padding: 24px; background: #ffffff; }
    .checkout-title { font-size: 20px; font-weight: 900; color: ${colors.accent}; text-align: center; padding-bottom: 14px; border-bottom: 1px solid #f0f0f0; margin-bottom: 20px; }
    .form-grid { display: grid; grid-template-columns: 1fr; gap: 24px; }
    @media (min-width: 768px) { .form-grid { grid-template-columns: 1fr 1fr; } }
    .form-group { margin-bottom: 14px; }
    .form-group label { display: block; font-size: 12px; font-weight: 600; color: #374151; margin-bottom: 4px; }
    .form-input { width: 100%; padding: 10px 12px; border-radius: 8px; border: 1px solid #d1d5db; font-size: 13px; color: #111827; background: #fff; }
    .cart-item-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 8px; padding: 10px; font-size: 12px; margin-top: 8px; }
    .qty-control { display: flex; align-items: center; border: 1px solid #d1d5db; background: #fff; border-radius: 4px; }
    .qty-btn { width: 24px; height: 24px; background: none; border: none; font-size: 14px; font-weight: bold; cursor: pointer; }
    .qty-val { width: 24px; text-align: center; font-weight: 700; }
    .order-table { border: 1px solid #e5e7eb; border-radius: 8px; padding: 12px; font-size: 12px; margin-bottom: 14px; }
    .order-row { display: flex; justify-content: space-between; padding: 6px 0; color: #4b5563; }
    .order-row.bold { font-weight: 800; color: #111827; border-top: 1px solid #e5e7eb; margin-top: 6px; padding-top: 8px; }
    .payment-box { background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 8px; padding: 10px 12px; font-size: 12px; margin-bottom: 8px; }
    .submit-order-btn { width: 100%; background: ${colors.cta}; color: #fff; font-size: 16px; font-weight: 900; padding: 14px; border-radius: 8px; border: none; cursor: pointer; }
    .success-modal { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.72); z-index: 999; align-items: center; justify-content: center; padding: 16px; }
    .success-content { background: #fff; border-radius: 16px; max-width: 480px; width: 100%; padding: 24px; text-align: center; }
    .mobile-bar { position: fixed; bottom: 0; left: 0; width: 100%; background: rgba(255,255,255,0.96); border-top: 1px solid #e5e7eb; padding: 6px 12px; display: flex; gap: 8px; z-index: 100; }
    @media (min-width: 640px) { .mobile-bar { display: none; } }
    .m-btn { flex: 1; padding: 9px 4px; border-radius: 8px; text-align: center; font-size: 12px; font-weight: 800; }
  </style>
</head>
<body>

  ${bodySectionsHtml}
  ${checkoutSectionHtml}

  <footer style="background:#0a0a0a;color:#d4d4d4;text-align:center;padding:24px 16px;font-size:12px;">
    Copyright © ${new Date().getFullYear()} <strong style="color:#fff;">${escapeHtml(brandName)}</strong> | হটলাইন: ${escapeHtml(whatsappNumber)}
  </footer>

  <div class="mobile-bar">
    <a href="tel:${escapeHtml(whatsappNumber)}" class="m-btn" style="background:#171717;color:#fff;">কল করুন</a>
    <a href="${waHref}" target="_blank" class="m-btn" style="background:#25D366;color:#fff;">হোয়াটসঅ্যাপ</a>
    <button onclick="scrollToCheckout()" class="m-btn" style="background:${colors.cta};color:#fff;border:none;">অর্ডার করুন</button>
  </div>

  <div id="successModal" class="success-modal">
    <div class="success-content">
      <div style="width:54px;height:54px;background:${colors.accent};color:#fff;font-size:28px;font-weight:900;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;margin-bottom:10px;">✓</div>
      <h3 style="font-size:20px;font-weight:900;margin-bottom:8px;">ধন্যবাদ! আপনার অর্ডারটি গৃহীত হয়েছে।</h3>
      <p style="font-size:13px;color:#4b5563;margin-bottom:12px;">অর্ডার আইডি: <strong id="resOrderId" style="color:${colors.accent};"></strong></p>
      <div style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;padding:12px;font-size:12px;text-align:left;margin-bottom:14px;">
        <p><strong>গ্রাহক:</strong> <span id="resName"></span></p>
        <p><strong>মোবাইল:</strong> <span id="resPhone"></span></p>
        <p><strong>ঠিকানা:</strong> <span id="resAddress"></span></p>
        <p><strong>সর্বমোট বিল:</strong> <strong id="resTotal" style="color:${colors.accent};font-size:14px;"></strong></p>
      </div>
      <a id="waConfirmLink" href="#" target="_blank" style="display:block;background:#25d366;color:#fff;padding:12px;border-radius:8px;font-weight:800;font-size:14px;">হোয়াটসঅ্যাপে দ্রুত কনফার্ম করুন</a>
      <button onclick="closeModal()" style="margin-top:10px;background:#f3f4f6;color:#374151;border:1px solid #d1d5db;padding:8px 20px;border-radius:6px;cursor:pointer;font-size:12px;font-weight:600;">বন্ধ করুন</button>
    </div>
  </div>

  <script>
    var unitPrice = ${unitPrice};
    var insideFee = ${insideCharge};
    var outsideFee = ${outsideCharge};
    var currentQty = 1;
    var whatsapp = '${escapeHtml(whatsappNumber)}';
    var productName = '${escapeHtml(title).replace(/'/g, "\\'")}';
    var unitLbl = '${escapeHtml(unitLabel).replace(/'/g, "\\'")}';

    function scrollToCheckout() {
      var el = document.getElementById('checkout-form-container') || document.getElementById('hotline-target');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
    function selectPackageAndScroll(q) {
      currentQty = q;
      updateDisplay();
      scrollToCheckout();
    }
    function getDeliveryFee() {
      var areaEl = document.getElementById('deliveryArea');
      var area = areaEl ? areaEl.value : 'inside';
      return area === 'inside' ? insideFee : outsideFee;
    }
    function adjustQty(diff) {
      currentQty = Math.max(1, currentQty + diff);
      updateDisplay();
    }
    function updateDisplay() {
      var sub = unitPrice * currentQty;
      var fee = getDeliveryFee();
      var total = sub + fee;
      var q1 = document.getElementById('qty-disp'); if (q1) q1.innerText = currentQty;
      var q2 = document.getElementById('cart-qty-text'); if (q2) q2.innerText = currentQty;
      var q3 = document.getElementById('cart-item-total'); if (q3) q3.innerText = '৳' + sub;
      var q4 = document.getElementById('order-qty-text'); if (q4) q4.innerText = currentQty;
      var q5 = document.getElementById('order-subtotal-text'); if (q5) q5.innerText = '৳' + sub;
      var q6 = document.getElementById('order-delivery-val'); if (q6) q6.innerText = fee === 0 ? 'ফ্রি' : ('৳' + fee);
      var q7 = document.getElementById('order-grand-total'); if (q7) q7.innerText = '৳' + total + '.00';
      var q8 = document.getElementById('btn-total-val'); if (q8) q8.innerText = total;
    }

    var days = ${daysStart}, hours = ${hoursStart}, mins = 57, secs = 52;
    setInterval(function() {
      if (secs > 0) { secs--; }
      else {
        secs = 59;
        if (mins > 0) { mins--; }
        else {
          mins = 59;
          if (hours > 0) { hours--; }
          else { hours = 23; if (days > 0) days--; }
        }
      }
      var dEl = document.getElementById('days-val');
      var hEl = document.getElementById('hours-val');
      var mEl = document.getElementById('mins-val');
      var sEl = document.getElementById('secs-val');
      if (dEl) dEl.innerText = days < 10 ? ('0' + days) : days;
      if (hEl) hEl.innerText = (hours < 10 ? '0' : '') + hours;
      if (mEl) mEl.innerText = (mins < 10 ? '0' : '') + mins;
      if (sEl) sEl.innerText = (secs < 10 ? '0' : '') + secs;
    }, 1000);

    function processOrder(e) {
      e.preventDefault();
      var name = document.getElementById('custName').value;
      var phone = document.getElementById('custPhone').value;
      var address = document.getElementById('custAddress').value;
      var total = (unitPrice * currentQty) + getDeliveryFee();
      var orderId = '${orderPrefix}-' + Math.floor(100000 + Math.random() * 900000);

      document.getElementById('resOrderId').innerText = orderId;
      document.getElementById('resName').innerText = name;
      document.getElementById('resPhone').innerText = phone;
      document.getElementById('resAddress').innerText = address;
      document.getElementById('resTotal').innerText = '৳' + total;

      var cleanWa = whatsapp.replace(/\\D/g, '');
      if (cleanWa.startsWith('0')) cleanWa = '88' + cleanWa;
      var waMsg = encodeURIComponent(
        'নতুন অর্ডার কনফার্মেশন!\\n' +
        'অর্ডার আইডি: #' + orderId + '\\n' +
        'পণ্য: ' + productName + ' (' + currentQty + ' ' + unitLbl + ')\\n' +
        'গ্রাহক: ' + name + '\\n' +
        'মোবাইল: ' + phone + '\\n' +
        'ঠিকানা: ' + address + '\\n' +
        'সর্বমোট বিল: ৳' + total
      );
      document.getElementById('waConfirmLink').href = 'https://wa.me/' + cleanWa + '?text=' + waMsg;
      document.getElementById('successModal').style.display = 'flex';
    }
    function closeModal() { document.getElementById('successModal').style.display = 'none'; }
  </script>
</body>
</html>`;
}

export function downloadSingleHtmlFile(data: LandingPageData, filename?: string) {
  const htmlContent = generateFullLandingPageHtml(data);
  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const safeTitle = (data.customSlug || data.productTitle || 'landing-page')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 30);

  a.href = url;
  a.download = filename || `${safeTitle || 'index'}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export async function downloadWebsiteZipPackage(data: LandingPageData, zipName?: string) {
  const zip = new JSZip();
  const htmlContent = generateFullLandingPageHtml(data);
  zip.file('index.html', htmlContent);

  const readmeText = `========================================================
  ${data.productTitle || 'ই-কমার্স ল্যান্ডিং পেজ'} - ফুল ওয়েবসাইট প্যাকেজ
  ${data.brandName || 'Code Karigor'} দ্বারা প্রস্তুতকৃত
========================================================

১. মোবাইলে বা কম্পিউটারে index.html ফাইলে ক্লিক করলেই সম্পূর্ণ ডিজাইন, ছবি ও অর্ডার ফর্মসহ ওয়েবসাইট চালু হবে।
২. cPanel বা Netlify Drop-এ আপলোড করলেই লাইভ ডোমেইনে ওয়েবসাইট পাবলিশ হয়ে যাবে।
`;
  zip.file('README.txt', readmeText);

  const content = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(content);
  const a = document.createElement('a');
  const safeTitle = (data.customSlug || data.productTitle || 'landing-page')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 30);

  a.href = url;
  a.download = zipName || `${safeTitle || 'website'}-package.zip`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
