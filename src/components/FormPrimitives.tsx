import React from 'react';

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export const toBanglaDigits = (value: number | string): string =>
  String(value).replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);

/**
 * Unified High-Contrast "Product Information" Form System Tokens
 * Backed by CSS variables declared in src/index.css
 */
export const FORM_PANEL_CLS = 'bg-transparent border-0 p-0';

export const FORM_SUBPANEL_CLS =
  'bg-transparent border-0 p-0 pb-5 border-b border-[var(--form-border-soft)]';

export const FORM_INPUT_CLS =
  'w-full h-[var(--form-input-height)] min-h-[var(--form-input-height)] shrink-0 px-3.5 bg-[var(--form-surface)] border-[1.5px] border-[var(--form-border)] rounded-[var(--form-radius)] text-[15px] sm:text-[15.5px] font-medium text-[var(--form-ink)] outline-none transition-colors hover:border-[var(--form-focus)] focus:border-[var(--form-focus)] focus:ring-2 focus:ring-[#1D56DB]/20 disabled:bg-[#F1F5F9] disabled:border-[#94A3B8] disabled:text-[#64748B] disabled:cursor-not-allowed';

export const FORM_INPUT_COMPACT_CLS =
  'w-full h-[42px] min-h-[42px] shrink-0 px-3 bg-[var(--form-surface)] border-[1.5px] border-[var(--form-border)] rounded-[var(--form-radius)] text-[14.5px] font-medium text-[var(--form-ink)] outline-none transition-colors hover:border-[var(--form-focus)] focus:border-[var(--form-focus)] focus:ring-2 focus:ring-[#1D56DB]/20 disabled:bg-[#F1F5F9] disabled:border-[#94A3B8]';

export const FORM_TEXTAREA_CLS =
  'w-full p-3.5 bg-[var(--form-surface)] border-[1.5px] border-[var(--form-border)] rounded-[var(--form-radius)] text-[15px] sm:text-[15.5px] font-medium text-[var(--form-ink)] outline-none transition-colors leading-relaxed resize-y hover:border-[var(--form-focus)] focus:border-[var(--form-focus)] focus:ring-2 focus:ring-[#1D56DB]/20 disabled:bg-[#F1F5F9] disabled:border-[#94A3B8]';

export const FORM_SELECT_CLS = `${FORM_INPUT_CLS} cursor-pointer`;

export const FORM_PRIMARY_BTN_CLS =
  'h-[var(--form-input-height)] min-h-[var(--form-input-height)] shrink-0 px-5 bg-[var(--form-focus)] hover:bg-[var(--form-ink)] text-white border-[1.5px] border-[var(--form-focus)] hover:border-[var(--form-ink)] rounded-[var(--form-radius)] text-[14px] sm:text-[14.5px] font-bold transition-colors cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap disabled:opacity-55 disabled:cursor-not-allowed';

export const FORM_DARK_BTN_CLS =
  'h-[var(--form-input-height)] min-h-[var(--form-input-height)] shrink-0 px-5 bg-[var(--form-ink)] hover:bg-[var(--form-focus)] text-white border-[1.5px] border-[var(--form-ink)] hover:border-[var(--form-focus)] rounded-[var(--form-radius)] text-[14px] sm:text-[14.5px] font-bold transition-colors cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap disabled:opacity-55 disabled:cursor-not-allowed';

export const FORM_SECONDARY_BTN_CLS =
  'h-[var(--form-input-height)] min-h-[var(--form-input-height)] shrink-0 px-4 bg-[var(--form-surface)] hover:bg-[var(--form-ink)] text-[var(--form-ink)] hover:text-white border-[1.5px] border-[var(--form-border)] rounded-[var(--form-radius)] text-[14px] sm:text-[14.5px] font-bold transition-colors cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap disabled:opacity-55 disabled:cursor-not-allowed';

export const FORM_COMPACT_BTN_CLS =
  'h-9 min-h-9 shrink-0 px-3.5 bg-[var(--form-surface)] hover:bg-[var(--form-ink)] text-[var(--form-ink)] hover:text-white border-[1.5px] border-[var(--form-border)] rounded-[var(--form-radius)] text-[12.5px] font-bold transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5 whitespace-nowrap disabled:opacity-55 disabled:cursor-not-allowed';

interface FormFieldProps {
  id?: string;
  label: string;
  required?: boolean;
  error?: string;
  meta?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

/**
 * Standard form field wrapper enforcing crisp medium sizing, bold labels,
 * mandatory indicator, and error-only bottom text.
 */
export const FormField: React.FC<FormFieldProps> = ({
  id,
  label,
  required = false,
  error,
  meta,
  children,
  className = '',
}) => (
  <div className={`space-y-1.5 ${className}`}>
    <div className="flex items-baseline justify-between gap-2">
      <label
        htmlFor={id}
        className="block text-[14px] sm:text-[15px] font-extrabold text-[var(--form-ink)] leading-snug"
      >
        <span>{label}</span>
        {required && (
          <span
            className="text-[var(--form-danger)] font-black text-[15px] ml-1"
            aria-label="বাধ্যতামূলক"
          >
            *
          </span>
        )}
      </label>
      {meta && <div className="shrink-0">{meta}</div>}
    </div>

    {children}

    {error && (
      <p className="text-[12.5px] font-bold text-[var(--form-danger)] leading-snug">
        {error}
      </p>
    )}
  </div>
);

interface FormSectionHeaderProps {
  index?: string;
  title: string;
  description?: string;
  right?: React.ReactNode;
}

/**
 * High-contrast underlined form section header with bold instruction hierarchy.
 */
export const FormSectionHeader: React.FC<FormSectionHeaderProps> = ({
  index,
  title,
  description,
  right,
}) => (
  <div className="flex flex-wrap items-end justify-between gap-3 pb-3 border-b-[1.5px] border-[var(--form-border)]">
    <div className="space-y-1 min-w-0">
      <h2 className="text-[17px] sm:text-[19px] font-black text-[var(--form-ink)] leading-snug tracking-tight">
        {index && (
          <span className="font-mono text-[var(--form-focus)] mr-2">{index}.</span>
        )}
        <span>{title}</span>
      </h2>
      {description && (
        <p className="text-[13px] font-bold text-[#0F172A] leading-snug">
          {description}
        </p>
      )}
    </div>
    {right && <div className="shrink-0">{right}</div>}
  </div>
);

interface FormCharCounterProps {
  current: number;
  max: number;
}

export const FormCharCounter: React.FC<FormCharCounterProps> = ({ current, max }) => {
  const isNearLimit = current > max * 0.9;
  const isOver = current > max;
  return (
    <span
      className={`font-mono text-[11.5px] font-extrabold tabular-nums ${
        isOver
          ? 'text-[var(--form-danger)]'
          : isNearLimit
          ? 'text-amber-700'
          : 'text-[#334155]'
      }`}
    >
      {toBanglaDigits(current)} / {toBanglaDigits(max)}
    </span>
  );
};

interface FormActionBarProps {
  left?: React.ReactNode;
  right?: React.ReactNode;
  className?: string;
}

/**
 * Bottom-anchored form action bar with responsive stacking on mobile.
 */
export const FormActionBar: React.FC<FormActionBarProps> = ({
  left,
  right,
  className = '',
}) => (
  <div
    className={`pt-4 border-t-[1.5px] border-[var(--form-border)] flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-2.5 ${className}`}
  >
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
      {left}
    </div>
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
      {right}
    </div>
  </div>
);
