import React, { useState } from 'react';
import { X, Download, Copy, Check, CheckCircle2 } from 'lucide-react';
import { LandingPageData } from './GeneratedEcommerceLandingPage';
import {
  downloadSingleHtmlFile,
  generateFullLandingPageHtml,
} from '../utils/exportLandingPageHtml';
import { getTemplateMeta } from '../data/landingTemplates';
import {
  FORM_PRIMARY_BTN_CLS,
  FORM_SECONDARY_BTN_CLS,
} from './FormPrimitives';

interface DownloadPageModalProps {
  isOpen: boolean;
  onClose: () => void;
  pageData: LandingPageData;
}

export const DownloadPageModal: React.FC<DownloadPageModalProps> = ({
  isOpen,
  onClose,
  pageData,
}) => {
  const [downloaded, setDownloaded] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  if (!isOpen) return null;

  const tplMeta = getTemplateMeta(pageData.templateId || 'template-1');
  const fileNameSlug = (pageData.customSlug || pageData.productTitle || 'landing-page')
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-|-$/g, '') || 'landing-page';

  const handleDownload = () => {
    downloadSingleHtmlFile(pageData);
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 3000);
  };

  const handleCopyCode = async () => {
    try {
      const html = generateFullLandingPageHtml(pageData);
      await navigator.clipboard.writeText(html);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2500);
    } catch {
      // Quiet fallback
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[90] bg-[#0F172A]/65 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[460px] bg-white border-[1.5px] border-[#0F172A] rounded-[2px] overflow-hidden text-[#0F172A] shadow-[0_24px_60px_rgba(15,23,42,0.28)]"
      >
        <div className="h-[4px] w-full bg-[#1D56DB]" />
        <div className="px-5 py-4 border-b-[1.5px] border-[#0F172A] flex items-center justify-between gap-3 bg-white">
          <div className="min-w-0">
            <span className="font-mono text-[10px] font-bold tracking-[0.08em] text-[#1D56DB] block">
              HTML // DOWNLOAD
            </span>
            <h2 className="text-[17px] sm:text-[18px] font-black text-[#0F172A] leading-tight">
              পেজ ডাউনলোড করুন
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="বন্ধ করুন"
            className="w-9 h-9 border-[1.5px] border-[#0F172A] rounded-[2px] bg-white hover:bg-[#0F172A] text-[#0F172A] hover:text-white flex items-center justify-center cursor-pointer shrink-0 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <p className="text-[13px] font-bold text-[#0F172A] leading-snug">
            সম্পূর্ণ পেজটি একটি একক HTML ফাইল হিসেবে নামিয়ে যেকোনো হোস্টিংয়ে আপলোড করতে পারবেন।
          </p>

          <div className="border-[1.5px] border-[#0F172A] divide-y divide-[#CBD5E1] text-[13px]">
            <div className="px-3.5 py-2.5 flex items-center justify-between gap-3">
              <span className="font-bold text-[#475569]">পেজের নাম</span>
              <span className="font-extrabold text-[#0F172A] truncate max-w-[60%] text-right">
                {pageData.productTitle || 'ল্যান্ডিং পেজ'}
              </span>
            </div>
            <div className="px-3.5 py-2.5 flex items-center justify-between gap-3">
              <span className="font-bold text-[#475569]">ডিজাইন</span>
              <span className="font-extrabold text-[#0F172A] truncate max-w-[60%] text-right">
                {tplMeta.englishName}
              </span>
            </div>
            <div className="px-3.5 py-2.5 flex items-center justify-between gap-3">
              <span className="font-bold text-[#475569]">ফাইল নাম</span>
              <span className="font-mono text-[12px] font-bold text-[#1D56DB] truncate max-w-[60%] text-right">
                {fileNameSlug}.html
              </span>
            </div>
          </div>

          {downloaded && (
            <div className="px-3 py-2 bg-[#EFF6FF] border-[1.5px] border-[#1D56DB] rounded-[2px] flex items-center gap-2 text-[13px] font-bold text-[#1D56DB]">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>HTML ফাইল ডাউনলোড শুরু হয়েছে।</span>
            </div>
          )}

          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              onClick={handleDownload}
              className={`${FORM_PRIMARY_BTN_CLS} w-full`}
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>HTML ডাউনলোড করুন →</span>
            </button>

            <button
              type="button"
              onClick={handleCopyCode}
              className={`${FORM_SECONDARY_BTN_CLS} w-full`}
            >
              {copiedCode ? (
                <>
                  <Check className="w-4 h-4 shrink-0 text-[#1D56DB]" />
                  <span>কোড কপি হয়েছে</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 shrink-0" />
                  <span>সম্পূর্ণ HTML কোড কপি করুন</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
