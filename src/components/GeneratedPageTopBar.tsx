import React from 'react';
import {
  ArrowLeft,
  Activity,
  Download,
  Settings,
  Pencil,
  Copy,
  Check,
  User as UserIcon,
  MessageCircle,
  Menu,
  X,
} from 'lucide-react';

export interface GeneratedPageTopBarProps {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
  onBack: () => void;
  onLiveRequest?: () => void;
  onDownload: () => void;
  onAdmin: () => void;
  onEdit: () => void;
  onCopyLink?: () => void;
  copiedLink?: boolean;
  onProfile: () => void;
  onLiveChat: () => void;
}

export const GeneratedPageTopBar: React.FC<GeneratedPageTopBarProps> = ({
  isOpen,
  onToggle,
  onClose,
  onBack,
  onLiveRequest,
  onDownload,
  onAdmin,
  onEdit,
  onCopyLink,
  copiedLink = false,
  onProfile,
  onLiveChat,
}) => {
  const itemCls =
    'w-full px-3.5 py-[8px] text-left text-[13px] font-bold text-[#0F172A] hover:bg-[#EFF6FF] hover:text-[#1D56DB] flex items-center gap-2.5 transition-colors cursor-pointer whitespace-nowrap';

  const runAction = (action: () => void) => {
    onClose();
    action();
  };

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/10"
        />
      )}

      <header className="sticky top-0 z-50 w-full bg-white select-none">
        {/* Blueprint Registration Frame */}
        <div className="relative w-full pt-[10px] sm:pt-[12px]">
          {/* Vertical Left & Right Crop Lines (extend past top & bottom hairlines to form exact + marks) */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[2px] sm:top-[4px] bottom-[-8px] left-[10px] sm:left-[18px] w-px bg-[#64748B]/75 z-10"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[2px] sm:top-[4px] bottom-[-8px] right-[10px] sm:right-[18px] w-px bg-[#64748B]/75 z-10"
          />

          {/* Horizontal Top & Bottom Hairlines (extend symmetrically past vertical lines for exact + marks) */}
          <div className="relative mx-[2px] sm:mx-[10px] border-t border-b border-[#64748B]/75">
            {/* Inner Header Row */}
            <div className="mx-[8px] h-[52px] sm:h-[58px] px-3 sm:px-5 flex items-center justify-between gap-3">
              {/* Left: Real Code Karigor Brand */}
              <button
                type="button"
                onClick={() => runAction(onBack)}
                className="flex items-center gap-2 sm:gap-2.5 shrink-0 cursor-pointer text-left group"
              >
                <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full overflow-hidden shrink-0 block">
                  <img
                    src="/assets/aistudio/835102706_122121082125426474_1345048415319262704_n_be501be3.jpg"
                    alt="Code Karigor"
                    className="w-full h-full object-cover scale-[1.35] block"
                  />
                </span>
                <span className="font-display text-[17px] sm:text-[21px] font-black uppercase tracking-[-0.02em] text-[#0F172A] group-hover:text-[#1D56DB] transition-colors whitespace-nowrap leading-none">
                  CODE KARIGOR
                </span>
              </button>

              {/* Right: Sharp Royal Blue Menu Button + Hanging White Panel */}
              <div className="relative z-50 shrink-0">
                <button
                  type="button"
                  onClick={onToggle}
                  aria-expanded={isOpen}
                  aria-label={isOpen ? 'মেনু বন্ধ করুন' : 'মেনু খুলুন'}
                  className="h-[34px] sm:h-[38px] px-3 sm:px-4 bg-[#1D56DB] hover:bg-[#1746B5] text-white rounded-none border border-[#1D56DB] inline-flex items-center gap-2 text-[13px] sm:text-[14px] font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>মেনু</span>
                  {isOpen ? (
                    <X className="w-[17px] h-[17px] shrink-0" strokeWidth={2} />
                  ) : (
                    <Menu className="w-[17px] h-[17px] shrink-0" strokeWidth={1.9} />
                  )}
                </button>

                {isOpen && (
                  <div className="absolute right-0 top-full mt-[14px] sm:mt-[16px] w-[196px] sm:w-[210px] bg-white border border-[#334155] rounded-none shadow-[0_6px_20px_rgba(15,23,42,0.14)] py-1.5 z-50">
                    <button
                      type="button"
                      onClick={() => runAction(onBack)}
                      className={itemCls}
                    >
                      <ArrowLeft className="w-4 h-4 text-[#1D56DB] shrink-0" strokeWidth={1.9} />
                      <span>ফিরুন</span>
                    </button>

                    {onLiveRequest && (
                      <button
                        type="button"
                        onClick={() => runAction(onLiveRequest)}
                        className={itemCls}
                      >
                        <Activity className="w-4 h-4 text-[#1D56DB] shrink-0" strokeWidth={1.9} />
                        <span>লাইভ রিকোয়েস্ট</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => runAction(onDownload)}
                      className={itemCls}
                    >
                      <Download className="w-4 h-4 text-[#1D56DB] shrink-0" strokeWidth={1.9} />
                      <span>ডাউনলোড</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => runAction(onAdmin)}
                      className={itemCls}
                    >
                      <Settings className="w-4 h-4 text-[#475569] shrink-0" strokeWidth={1.8} />
                      <span>অ্যাডমিন</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => runAction(onEdit)}
                      className={itemCls}
                    >
                      <Pencil className="w-4 h-4 text-[#1D56DB] shrink-0" strokeWidth={1.8} />
                      <span>এডিট</span>
                    </button>

                    {onCopyLink && (
                      <button
                        type="button"
                        onClick={() => runAction(onCopyLink)}
                        className={itemCls}
                      >
                        {copiedLink ? (
                          <Check className="w-4 h-4 text-[#1D56DB] shrink-0" strokeWidth={2} />
                        ) : (
                          <Copy className="w-4 h-4 text-[#475569] shrink-0" strokeWidth={1.8} />
                        )}
                        <span>{copiedLink ? 'লিংক কপি হয়েছে' : 'লিংক কপি'}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => runAction(onProfile)}
                      className={itemCls}
                    >
                      <UserIcon className="w-4 h-4 text-[#475569] shrink-0" strokeWidth={1.8} />
                      <span>প্রোফাইল</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => runAction(onLiveChat)}
                      className={itemCls}
                    >
                      <MessageCircle className="w-4 h-4 text-[#475569] shrink-0" strokeWidth={1.8} />
                      <span>লাইভ চ্যাট</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Clean Breathing Strip + Thick Royal Blue Horizontal Bar */}
        <div className="w-full pt-[10px] sm:pt-[12px] bg-white">
          <div className="w-full h-[6px] sm:h-[7px] bg-[#1D56DB]" />
        </div>
      </header>
    </>
  );
};
