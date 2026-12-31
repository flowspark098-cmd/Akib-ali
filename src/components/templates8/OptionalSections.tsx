import React from 'react';
import { PackageCheck } from 'lucide-react';
import type { ResolvedTemplateContent } from './templateTypes';

interface OptionalSectionsProps {
  c: ResolvedTemplateContent;
  accentColor: string;
  ctaColor?: string;
  bgTint?: string;
  onOrderClick?: () => void;
}

export const OptionalReviewsSection: React.FC<OptionalSectionsProps> = ({
  c,
  accentColor,
}) => {
  if (!c.showReviews) return null;

  return (
    <section className="w-full bg-white py-10 px-4 border-t border-gray-200">
      <div className="max-w-[960px] mx-auto space-y-6 text-center">
        <h2
          className="text-xl sm:text-2xl font-bold leading-snug"
          style={{ color: accentColor }}
        >
          {c.reviewsHeading}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
          {c.reviewsList.map((rev, idx) => (
            <div
              key={idx}
              className="bg-gray-50 border border-gray-200 rounded-md p-4 flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-amber-500 font-bold">★★★★★</span>
                  <span className="font-semibold truncate" style={{ color: accentColor }}>
                    {rev.tag}
                  </span>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">“{rev.quote}”</p>
              </div>
              <div className="pt-2 border-t border-gray-200 text-xs font-bold text-gray-900">
                — {rev.name}, {rev.city}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const OptionalPackagesSection: React.FC<OptionalSectionsProps> = ({
  c,
  accentColor,
  ctaColor,
  bgTint = '#f8fafc',
  onOrderClick,
}) => {
  if (!c.showPackages) return null;

  return (
    <section className="w-full py-10 px-4 border-t border-gray-200" style={{ backgroundColor: bgTint }}>
      <div className="max-w-[960px] mx-auto space-y-6 text-center">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
          {c.packagesHeading}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          {c.packagesList.map((pkg, idx) => {
            const oldP = Number(pkg.oldPrice) || 0;
            return (
              <div
                key={`${pkg.name}-${idx}`}
                className="bg-white rounded-md border-2 p-4 flex flex-col justify-between gap-3 shadow-xs"
                style={{ borderColor: pkg.popular ? accentColor : '#e5e7eb' }}
              >
                <div className="space-y-1.5">
                  <span className="text-xs font-bold" style={{ color: accentColor }}>
                    {pkg.tag || 'অফার'}
                  </span>
                  <h3 className="text-base font-bold text-gray-900">{pkg.name}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">{pkg.desc}</p>
                  <div className="pt-1 flex items-baseline gap-2 tabular-nums">
                    <span className="text-xl font-bold" style={{ color: accentColor }}>
                      ৳{pkg.price}
                    </span>
                    {c.applyOffer && oldP > pkg.price && (
                      <span className="text-xs line-through text-gray-400">৳{oldP}</span>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onOrderClick}
                  className="w-full min-h-[42px] rounded text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer hover:opacity-95 transition"
                  style={{ backgroundColor: ctaColor || accentColor }}
                >
                  <PackageCheck className="w-4 h-4" />
                  <span>{c.ctaText}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
