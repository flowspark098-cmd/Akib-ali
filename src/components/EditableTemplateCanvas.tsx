import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  GeneratedEcommerceLandingPage,
  InlineElementOverride,
  LandingPageData,
  OrderRecord,
} from './GeneratedEcommerceLandingPage';
import { normalizeTemplateId } from '../data/landingTemplates';

export interface SelectedEditableElement {
  key: string;
  tag: string;
  label: string;
  isImage: boolean;
  isButton: boolean;
  currentText: string;
  origText: string;
  currentSrc: string;
  origSrc: string;
  currentColor: string;
  currentBgColor: string;
  currentFontSize: number;
  currentTextAlign: 'left' | 'center' | 'right';
  isHidden: boolean;
}

interface EditableTemplateCanvasProps {
  data: LandingPageData;
  isEditing: boolean;
  isMobilePreview?: boolean;
  selectedKey?: string | null;
  onSelectElement?: (el: SelectedEditableElement | null) => void;
  onPlaceOrder?: (order: OrderRecord) => void;
}

const EDITABLE_SELECTOR = 'h1, h2, h3, h4, p, li, button, a, img, strong';

function getFriendlyLabel(tag: string): string {
  switch (tag) {
    case 'h1':
      return 'প্রধান শিরোনাম';
    case 'h2':
      return 'শিরোনাম';
    case 'h3':
    case 'h4':
      return 'সাব-শিরোনাম';
    case 'p':
      return 'টেক্সট';
    case 'li':
      return 'তালিকার আইটেম';
    case 'button':
      return 'বাটন';
    case 'a':
      return 'লিংক / বাটন';
    case 'img':
      return 'ছবি';
    default:
      return 'লেখা';
  }
}

function rgbToHex(rgb: string): string {
  if (!rgb || rgb === 'transparent' || rgb === 'rgba(0, 0, 0, 0)') return '';
  if (rgb.startsWith('#')) return rgb;
  const match = rgb.match(/\d+/g);
  if (!match || match.length < 3) return '';
  const r = Number(match[0]).toString(16).padStart(2, '0');
  const g = Number(match[1]).toString(16).padStart(2, '0');
  const b = Number(match[2]).toString(16).padStart(2, '0');
  return `#${r}${g}${b}`;
}

function getDirectTextTarget(el: HTMLElement): HTMLElement {
  // Preserve icons inside li, button, a by targeting the deepest visible text span
  if (el.tagName === 'LI' || el.tagName === 'BUTTON' || el.tagName === 'A') {
    const spans = Array.from(el.querySelectorAll('span')).filter(
      (s) => !s.querySelector('svg') && (s.textContent || '').trim().length > 0
    );
    if (spans.length === 1) return spans[0];
    if (spans.length > 1) return spans[spans.length - 1];
  }
  return el;
}

function collectEditableElements(root: HTMLElement): HTMLElement[] {
  const candidates = Array.from(root.querySelectorAll<HTMLElement>(EDITABLE_SELECTOR));
  return candidates.filter((el) => {
    if (el.closest('[data-no-inline-edit="true"]')) return false;
    if (el.closest('[data-wp-overlay="true"]')) return false;
    if (el.tagName === 'STRONG' && (el.parentElement?.tagName === 'P' || el.parentElement?.tagName === 'LI')) {
      return false;
    }
    if (el.tagName === 'A' && el.querySelector('img')) {
      // Allow clicking the inner image directly
      return false;
    }
    if (el.tagName === 'BUTTON' && el.querySelector('img')) {
      return false;
    }
    if (el.tagName === 'IMG') {
      const rect = el.getBoundingClientRect();
      return el.getAttribute('src') !== '' && rect.width >= 20 && rect.height >= 20;
    }
    const text = (el.textContent || '').trim();
    if (!text) return false;
    // Skip wrapper tags that contain block children we already index
    if (el.tagName === 'P' && el.querySelector('button, img')) return false;
    return true;
  });
}

function readElementSnapshot(el: HTMLElement): SelectedEditableElement {
  const key = el.dataset.wpEditKey || '';
  const tag = el.tagName.toLowerCase();
  const isImage = tag === 'img';
  const isButton = tag === 'button' || tag === 'a';
  const textTarget = getDirectTextTarget(el);
  const computed = window.getComputedStyle(isImage ? el : textTarget);
  const alignRaw = computed.textAlign;
  const textAlign: 'left' | 'center' | 'right' =
    alignRaw === 'center' ? 'center' : alignRaw === 'right' ? 'right' : 'left';

  return {
    key,
    tag,
    label: getFriendlyLabel(tag),
    isImage,
    isButton,
    currentText: isImage ? '' : (textTarget.textContent || '').trim(),
    origText: isImage ? '' : (el.dataset.wpOrigText ?? (textTarget.textContent || '').trim()),
    currentSrc: isImage ? (el as HTMLImageElement).getAttribute('src') || '' : '',
    origSrc: isImage ? el.dataset.wpOrigSrc || (el as HTMLImageElement).getAttribute('src') || '' : '',
    currentColor: rgbToHex(computed.color) || '#0f172a',
    currentBgColor: rgbToHex(window.getComputedStyle(el).backgroundColor) || '',
    currentFontSize: Math.round(parseFloat(computed.fontSize) || 16),
    currentTextAlign: textAlign,
    isHidden: el.dataset.wpHidden === 'true',
  };
}

function applyOverrideToElement(el: HTMLElement, ov?: InlineElementOverride) {
  const tag = el.tagName.toLowerCase();
  const isImage = tag === 'img';
  const textTarget = getDirectTextTarget(el);

  if (!isImage && el.dataset.wpOrigText === undefined) {
    el.dataset.wpOrigText = (textTarget.textContent || '').trim();
  }
  if (isImage && el.dataset.wpOrigSrc === undefined) {
    el.dataset.wpOrigSrc = (el as HTMLImageElement).getAttribute('src') || '';
  }

  // Restore or apply text
  if (!isImage) {
    if (ov?.text !== undefined) {
      if (textTarget.textContent !== ov.text) {
        textTarget.textContent = ov.text;
      }
    } else if (el.dataset.wpOrigText !== undefined && el.dataset.wpHadTextOverride === 'true') {
      textTarget.textContent = el.dataset.wpOrigText;
    }
    el.dataset.wpHadTextOverride = ov?.text !== undefined ? 'true' : 'false';
  }

  // Restore or apply image src & fit mode
  if (isImage) {
    const imgEl = el as HTMLImageElement;
    if (ov?.src) {
      if (imgEl.getAttribute('src') !== ov.src) {
        imgEl.setAttribute('src', ov.src);
      }
      el.dataset.wpHadSrcOverride = 'true';
    } else if (el.dataset.wpOrigSrc && el.dataset.wpHadSrcOverride === 'true') {
      imgEl.setAttribute('src', el.dataset.wpOrigSrc);
      el.dataset.wpHadSrcOverride = 'false';
    }
    if (ov?.objectFit) {
      imgEl.style.objectFit = ov.objectFit;
      el.dataset.wpHadFit = 'true';
    } else if (el.dataset.wpHadFit === 'true') {
      imgEl.style.objectFit = '';
      el.dataset.wpHadFit = 'false';
    }
  }

  // Styles
  textTarget.style.color = ov?.color || '';
  if (ov?.bgColor) {
    el.style.backgroundColor = ov.bgColor;
  } else if (el.dataset.wpHadBg === 'true') {
    el.style.backgroundColor = '';
  }
  el.dataset.wpHadBg = ov?.bgColor ? 'true' : 'false';

  if (ov?.fontSize && ov.fontSize > 0) {
    textTarget.style.fontSize = `${ov.fontSize}px`;
    el.dataset.wpHadSize = 'true';
  } else if (el.dataset.wpHadSize === 'true') {
    textTarget.style.fontSize = '';
    el.dataset.wpHadSize = 'false';
  }

  if (ov?.textAlign) {
    el.style.textAlign = ov.textAlign;
    el.dataset.wpHadAlign = 'true';
  } else if (el.dataset.wpHadAlign === 'true') {
    el.style.textAlign = '';
    el.dataset.wpHadAlign = 'false';
  }

  if (ov?.hidden) {
    el.dataset.wpHidden = 'true';
    el.style.opacity = '0.28';
    el.style.filter = 'grayscale(1)';
  } else {
    el.dataset.wpHidden = 'false';
    el.style.opacity = '';
    el.style.filter = '';
  }
}

export const EditableTemplateCanvas: React.FC<EditableTemplateCanvasProps> = ({
  data,
  isEditing,
  isMobilePreview = false,
  selectedKey = null,
  onSelectElement,
  onPlaceOrder,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const templateId = normalizeTemplateId(data?.templateId);
  const [hoverRect, setHoverRect] = useState<{
    top: number;
    left: number;
    width: number;
    height: number;
    label: string;
  } | null>(null);
  const [selectedRect, setSelectedRect] = useState<{
    top: number;
    left: number;
    width: number;
    height: number;
    label: string;
  } | null>(null);

  const measureRelative = useCallback((el: HTMLElement | null) => {
    const root = containerRef.current;
    if (!root || !el || !root.contains(el)) return null;
    const rootRect = root.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) return null;
    return {
      top: r.top - rootRect.top + root.scrollTop,
      left: r.left - rootRect.left + root.scrollLeft,
      width: r.width,
      height: r.height,
      label: getFriendlyLabel(el.tagName.toLowerCase()),
    };
  }, []);

  // Index editable DOM nodes and apply saved inlineEdits
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const tagCounters: Record<string, number> = {};
    const nodes = collectEditableElements(root);
    const edits = data?.inlineEdits || {};

    nodes.forEach((el) => {
      const tag = el.tagName.toLowerCase();
      const idx = tagCounters[tag] ?? 0;
      tagCounters[tag] = idx + 1;
      const key = `${templateId}::${tag}::${idx}`;
      el.dataset.wpEditKey = key;

      const ov = edits[key];
      if (!isEditing && ov?.hidden) {
        el.style.display = 'none';
      } else {
        if (!isEditing && el.style.display === 'none') {
          el.style.display = '';
        }
        applyOverrideToElement(el, ov);
      }

      if (isEditing) {
        el.style.cursor = 'pointer';
      } else {
        el.style.cursor = '';
      }
    });

    if (isEditing && selectedKey) {
      const activeEl = root.querySelector<HTMLElement>(`[data-wp-edit-key="${CSS.escape(selectedKey)}"]`);
      setSelectedRect(measureRelative(activeEl));
    } else {
      setSelectedRect(null);
    }
  }, [data, templateId, isEditing, selectedKey, measureRelative, isMobilePreview]);

  // Re-measure overlay on resize
  useEffect(() => {
    if (!isEditing || !selectedKey) return;
    const handleResize = () => {
      const root = containerRef.current;
      if (!root) return;
      const activeEl = root.querySelector<HTMLElement>(`[data-wp-edit-key="${CSS.escape(selectedKey)}"]`);
      setSelectedRect(measureRelative(activeEl));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isEditing, selectedKey, measureRelative]);

  const findTargetEditable = (rawTarget: EventTarget | null): HTMLElement | null => {
    const root = containerRef.current;
    if (!root || !(rawTarget instanceof HTMLElement)) return null;
    if (rawTarget.closest('[data-no-inline-edit="true"]')) return null;
    if (rawTarget.closest('[data-wp-overlay="true"]')) return null;
    const hit = rawTarget.closest<HTMLElement>('[data-wp-edit-key]');
    if (hit && root.contains(hit)) return hit;
    return null;
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isEditing) return;
    if (
      e.target instanceof HTMLElement &&
      e.target.closest('input, textarea, select')
    ) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    const target = findTargetEditable(e.target);
    if (!target) return;

    e.preventDefault();
    e.stopPropagation();

    setSelectedRect(measureRelative(target));
    onSelectElement?.(readElementSnapshot(target));
  };

  const handleSubmitCapture = (e: React.FormEvent<HTMLDivElement>) => {
    if (!isEditing) return;
    e.preventDefault();
    e.stopPropagation();
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isEditing) return;
    const target = findTargetEditable(e.target);
    if (!target || target.dataset.wpEditKey === selectedKey) {
      if (hoverRect) setHoverRect(null);
      return;
    }
    setHoverRect(measureRelative(target));
  };

  const handleMouseLeave = () => {
    if (hoverRect) setHoverRect(null);
  };

  return (
    <div
      ref={containerRef}
      data-wp-canvas="true"
      onClickCapture={handleClickCapture}
      onSubmitCapture={handleSubmitCapture}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full"
    >
      <GeneratedEcommerceLandingPage
        data={data}
        isMobilePreview={isMobilePreview}
        onPlaceOrder={isEditing ? undefined : onPlaceOrder}
      />

      {/* Hover Outline (Desktop Edit Mode) */}
      {isEditing && hoverRect && (
        <div
          data-wp-overlay="true"
          aria-hidden="true"
          className="pointer-events-none absolute z-30 border border-dashed border-[#1D56DB] bg-[#1D56DB]/[0.04]"
          style={{
            top: hoverRect.top - 2,
            left: hoverRect.left - 2,
            width: hoverRect.width + 4,
            height: hoverRect.height + 4,
          }}
        >
          <span className="absolute -top-5 left-[-1px] bg-[#0F172A] text-white text-[10px] font-bold px-1.5 py-0.5 leading-none rounded-none whitespace-nowrap">
            {hoverRect.label}
          </span>
        </div>
      )}

      {/* Selected Element Highlight with Blueprint Resize Handles */}
      {isEditing && selectedRect && (
        <div
          data-wp-overlay="true"
          aria-hidden="true"
          className="pointer-events-none absolute z-40 border-2 border-[#1D56DB] bg-[#1D56DB]/[0.05]"
          style={{
            top: selectedRect.top - 3,
            left: selectedRect.left - 3,
            width: selectedRect.width + 6,
            height: selectedRect.height + 6,
          }}
        >
          <span className="absolute -top-[21px] -left-[2px] bg-[#1D56DB] text-white text-[10px] font-bold px-2 py-[3px] leading-none rounded-none whitespace-nowrap">
            এডিট: {selectedRect.label}
          </span>
          {/* Crisp Square Selection Handles */}
          <span className="w-[7px] h-[7px] bg-white border-[1.5px] border-[#1D56DB] absolute -top-[4px] -left-[4px]" />
          <span className="w-[7px] h-[7px] bg-white border-[1.5px] border-[#1D56DB] absolute -top-[4px] -right-[4px]" />
          <span className="w-[7px] h-[7px] bg-white border-[1.5px] border-[#1D56DB] absolute -bottom-[4px] -left-[4px]" />
          <span className="w-[7px] h-[7px] bg-white border-[1.5px] border-[#1D56DB] absolute -bottom-[4px] -right-[4px]" />
          <span className="w-[7px] h-[7px] bg-white border-[1.5px] border-[#1D56DB] absolute -top-[4px] left-1/2 -translate-x-1/2" />
          <span className="w-[7px] h-[7px] bg-white border-[1.5px] border-[#1D56DB] absolute -bottom-[4px] left-1/2 -translate-x-1/2" />
          <span className="w-[7px] h-[7px] bg-white border-[1.5px] border-[#1D56DB] absolute top-1/2 -left-[4px] -translate-y-1/2" />
          <span className="w-[7px] h-[7px] bg-white border-[1.5px] border-[#1D56DB] absolute top-1/2 -right-[4px] -translate-y-1/2" />
        </div>
      )}
    </div>
  );
};
