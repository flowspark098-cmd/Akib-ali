import React, { useState, useEffect, useRef, useCallback } from 'react';
import type { User } from '@supabase/supabase-js';
import { ArrowLeft, MessageCircle, Send, Loader2, AlertCircle } from 'lucide-react';

export interface LiveChatMessage {
  id: string;
  threadId: string;
  sender: 'client' | 'admin';
  senderName: string;
  senderEmail?: string;
  text: string;
  createdAt: string;
}

export interface LiveChatThread {
  id: string;
  clientName: string;
  clientEmail?: string;
  updatedAt: string;
  unreadByAdmin: number;
  messages: LiveChatMessage[];
}

const THREAD_STORAGE_KEY = 'ck_live_chat_thread_id';

function getOrCreateClientThreadId(authUser: User | null): string {
  if (authUser?.id) {
    return `user_${authUser.id.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 48)}`;
  }
  try {
    const existing = localStorage.getItem(THREAD_STORAGE_KEY);
    if (existing && existing.length >= 6) return existing;
    const generated = `guest_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
    localStorage.setItem(THREAD_STORAGE_KEY, generated);
    return generated;
  } catch {
    return `guest_${Date.now().toString(36)}`;
  }
}

function formatChatTime(iso: string): string {
  try {
    return new Date(iso).toLocaleTimeString('bn-BD', {
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

const QUICK_PROMPTS = [
  'ল্যান্ডিং পেজ ডিজাইন সাহায্য চাই',
  'পেমেন্ট ও প্ল্যান সম্পর্কে জানতে চাই',
  'ডোমেইন সেটআপ করতে চাই',
  'অর্ডার বা সেটিংসে সমস্যা হচ্ছে',
];

interface LiveChatPageProps {
  onBack: () => void;
  authUser: User | null;
}

export const LiveChatPage: React.FC<LiveChatPageProps> = ({ onBack, authUser }) => {
  const threadId = React.useMemo(() => getOrCreateClientThreadId(authUser), [authUser]);
  const initialName =
    (authUser?.user_metadata?.full_name as string | undefined) ||
    authUser?.email?.split('@')[0] ||
    '';

  const [clientName, setClientName] = useState(initialName);
  const [messages, setMessages] = useState<LiveChatMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  const listEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (initialName && !clientName) {
      setClientName(initialName);
    }
  }, [initialName, clientName]);

  const fetchThread = useCallback(async () => {
    try {
      const resp = await fetch(`/api/live-chat/thread/${encodeURIComponent(threadId)}`, {
        cache: 'no-store',
      });
      if (!resp.ok) return;
      const data = (await resp.json()) as { thread: LiveChatThread | null };
      if (data.thread && Array.isArray(data.thread.messages)) {
        setMessages(data.thread.messages);
      }
    } catch {
      // Quiet retry on next poll
    } finally {
      setIsLoading(false);
    }
  }, [threadId]);

  useEffect(() => {
    fetchThread();
    const timer = window.setInterval(fetchThread, 3000);
    return () => window.clearInterval(timer);
  }, [fetchThread]);

  useEffect(() => {
    listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  const handleSend = async (customText?: string) => {
    const text = (customText ?? draft).trim();
    if (!text || isSending) return;

    setErrorText(null);
    setIsSending(true);
    try {
      const resp = await fetch('/api/live-chat/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          threadId,
          sender: 'client',
          senderName: clientName.trim() || 'ক্লায়েন্ট',
          senderEmail: authUser?.email || undefined,
          text,
        }),
      });
      const data = (await resp.json()) as {
        thread?: LiveChatThread;
        error?: string;
      };
      if (!resp.ok) {
        setErrorText(data.error || 'মেসেজ পাঠানো যায়নি। আবার চেষ্টা করুন।');
        return;
      }
      if (data.thread && Array.isArray(data.thread.messages)) {
        setMessages(data.thread.messages);
      }
      if (!customText) {
        setDraft('');
      }
      inputRef.current?.focus();
    } catch {
      setErrorText('সার্ভারের সাথে সংযোগ করা যায়নি। আবার চেষ্টা করুন।');
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed inset-0 z-[95] h-[100dvh] w-full bg-[#F8FAFC] text-[#0F172A] flex flex-col overflow-hidden">
      {/* Top Blue Accent Bar + Crisp Header */}
      <header className="shrink-0 bg-white border-b-[1.5px] border-[#0F172A]">
        <div className="h-[4px] w-full bg-[#1D56DB]" />
        <div className="max-w-[760px] mx-auto px-3 sm:px-5 h-[58px] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBack}
              className="h-9 px-3 border-[1.5px] border-[#0F172A] rounded-[2px] bg-white hover:bg-[#0F172A] hover:text-white text-[12.5px] font-bold flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>ফিরুন</span>
            </button>

            <div className="min-w-0">
              <span className="font-mono text-[10px] font-bold tracking-[0.08em] text-[#1D56DB] block leading-none mb-0.5">
                LIVE // CHAT
              </span>
              <h1 className="text-[16px] sm:text-[17px] font-black leading-tight truncate text-[#0F172A]">
                লাইভ চ্যাট
              </h1>
            </div>
          </div>

          <span className="w-9 h-9 border-[1.5px] border-[#1D56DB] rounded-[2px] bg-[#EFF6FF] text-[#1D56DB] flex items-center justify-center shrink-0">
            <MessageCircle className="w-4 h-4" />
          </span>
        </div>
      </header>

      {/* Optional Name Bar for Guests */}
      {!authUser && (
        <div className="shrink-0 bg-white border-b border-[#CBD5E1]">
          <div className="max-w-[760px] mx-auto px-3 sm:px-5 py-2.5 flex items-center gap-2.5">
            <label htmlFor="chat-guest-name" className="text-[12.5px] font-extrabold text-[#0F172A] shrink-0">
              আপনার নাম
            </label>
            <input
              id="chat-guest-name"
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="flex-1 min-w-0 h-9 px-3 bg-white border-[1.5px] border-[#0F172A] rounded-[2px] text-[13.5px] font-medium text-[#0F172A] outline-none transition-colors hover:border-[#1D56DB] focus:border-[#1D56DB] focus:ring-2 focus:ring-[#1D56DB]/20"
            />
          </div>
        </div>
      )}

      {/* Scrollable Message List */}
      <main className="flex-1 min-h-0 overflow-y-auto">
        <div className="max-w-[760px] mx-auto px-3 sm:px-5 py-4 space-y-3">
          {isLoading ? (
            <div className="py-16 flex flex-col items-center justify-center gap-2 text-[#475569]">
              <Loader2 className="w-5 h-5 animate-spin text-[#1D56DB]" />
              <span className="text-[13px] font-bold">চ্যাট লোড হচ্ছে...</span>
            </div>
          ) : messages.length === 0 ? (
            <div className="bg-white border-[1.5px] border-[#0F172A] rounded-[2px] p-5 sm:p-6 text-center space-y-4 mt-4">
              <div className="w-12 h-12 mx-auto border-[1.5px] border-[#1D56DB] rounded-[2px] bg-[#EFF6FF] flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-[#1D56DB]" />
              </div>
              <div className="space-y-1">
                <h2 className="text-[17px] font-black text-[#0F172A]">সরাসরি মেসেজ করুন</h2>
                <p className="text-[13px] font-bold text-[#475569] max-w-[360px] mx-auto leading-relaxed">
                  আপনার প্রশ্ন এখানে লিখুন, আমাদের টিম এখান থেকেই সরাসরি উত্তর দেবে।
                </p>
              </div>
              <div className="pt-1 flex flex-wrap justify-center gap-2">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    disabled={isSending}
                    onClick={() => handleSend(prompt)}
                    className="min-h-[40px] px-3.5 border-[1.5px] border-[#0F172A] rounded-[2px] bg-white hover:bg-[#1D56DB] hover:border-[#1D56DB] hover:text-white text-[12.5px] font-bold cursor-pointer transition-colors"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg) => {
              const isClient = msg.sender === 'client';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isClient ? 'items-end' : 'items-start'}`}
                >
                  <span className="text-[10.5px] font-bold text-[#475569] mb-1 px-0.5">
                    {isClient ? 'আপনি' : msg.senderName || 'সাপোর্ট টিম'}
                    {msg.createdAt ? ` · ${formatChatTime(msg.createdAt)}` : ''}
                  </span>
                  <div
                    className={`max-w-[85%] sm:max-w-[72%] px-3.5 py-2.5 border-[1.5px] rounded-[2px] text-[14px] font-medium leading-relaxed whitespace-pre-wrap break-words ${
                      isClient
                        ? 'bg-[#1D56DB] text-white border-[#1D56DB]'
                        : 'bg-white text-[#0F172A] border-[#0F172A]'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              );
            })
          )}
          <div ref={listEndRef} />
        </div>
      </main>

      {/* Error Bar */}
      {errorText && (
        <div className="shrink-0 bg-[#FEF2F2] border-t-[1.5px] border-[#DC2626] px-3 sm:px-5 py-2">
          <div className="max-w-[760px] mx-auto flex items-center gap-2 text-[12.5px] font-bold text-[#DC2626]">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorText}</span>
          </div>
        </div>
      )}

      {/* Pinned Bottom Composer */}
      <footer className="shrink-0 bg-white border-t-[1.5px] border-[#0F172A]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="max-w-[760px] mx-auto px-3 sm:px-5 py-2.5 flex items-end gap-2"
        >
          <textarea
            ref={inputRef}
            rows={1}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="আপনার মেসেজ লিখুন..."
            className="flex-1 min-w-0 min-h-[var(--form-input-height)] max-h-[120px] px-3.5 py-2.5 bg-[var(--form-surface)] border-[1.5px] border-[var(--form-border)] rounded-[var(--form-radius)] text-[13.5px] font-medium text-[var(--form-ink)] placeholder:text-[var(--form-placeholder)] outline-none transition-colors hover:border-[var(--form-focus)] focus:border-[var(--form-focus)] focus:ring-2 focus:ring-[#1D56DB]/20 resize-none leading-snug"
          />
          <button
            type="submit"
            disabled={isSending || !draft.trim()}
            className="h-[var(--form-input-height)] px-4 bg-[var(--form-focus)] hover:bg-[var(--form-ink)] disabled:opacity-55 disabled:cursor-not-allowed text-white border-[1.5px] border-[var(--form-focus)] hover:border-[var(--form-ink)] rounded-[var(--form-radius)] text-[13px] font-bold flex items-center justify-center gap-1.5 shrink-0 cursor-pointer transition-colors"
          >
            {isSending ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
            <span>পাঠান</span>
          </button>
        </form>
      </footer>
    </div>
  );
};
