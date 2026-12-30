import React, { useState, type FormEvent } from "react";
import { Loader2, RefreshCw, Send, Trash2 } from "lucide-react";
import { useSharedData } from "@/lib/use-shared-data";
import { Reveal, SectionTitle } from "./decor";

function formatMessageDate(iso: string): string {
  try {
    return new Date(iso).toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  } catch {
    return "";
  }
}

export function SharedMessagesBoard() {
  const {
    messages,
    storageMode,
    isLoading,
    isRefreshing,
    error: syncError,
    refresh,
    addMessage,
    deleteMessage,
  } = useSharedData();

  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [successNote, setSuccessNote] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanMessage = message.trim();
    if (!cleanName || !cleanMessage) {
      setFormError("Please enter both your name and a birthday message.");
      return;
    }

    setIsSubmitting(true);
    setFormError(null);
    setSuccessNote(null);

    try {
      await addMessage({ name: cleanName, message: cleanMessage });
      setMessage("");
      setSuccessNote("Your birthday note was pinned to our guestbook.");
      window.setTimeout(() => setSuccessNote(null), 4000);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Could not save your message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      await deleteMessage(id);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Could not delete message.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section
      id="messages"
      className="relative scroll-mt-16 overflow-x-clip bg-editorial-alabaster px-5 sm:px-8 py-18 sm:py-24"
    >
      <div className="mx-auto max-w-4xl xl:max-w-5xl">
        <SectionTitle
          eyebrow="shared guestbook"
          title="Birthday Wishes & Notes"
          subtitle="Leave a heartfelt note — both of us can read every message live from anywhere."
        />

        {/* Refined Stationery Composer Card */}
        <Reveal className="relative mx-auto max-w-2xl rounded-2xl border border-[#E5D6CE] bg-white p-6 sm:p-8 shadow-[0_18px_46px_-18px_rgba(47,32,36,0.14)] mb-12 text-[#2F2024]">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="guestbook-name"
                className="block font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[#6E555B] mb-1.5"
              >
                Your Name
              </label>
              <input
                id="guestbook-name"
                type="text"
                maxLength={80}
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (formError) setFormError(null);
                }}
                disabled={isSubmitting}
                placeholder="Write your name…"
                className="w-full rounded-lg border border-[#E3D5CE] bg-[#FBF6F0]/60 px-4 py-2.5 font-sans text-sm text-[#2F2024] placeholder:text-[#A48F93] outline-none transition focus:border-[#6B283A] focus:bg-white focus:ring-2 focus:ring-[#E8C5CC]/50"
              />
            </div>

            <div>
              <label
                htmlFor="guestbook-message"
                className="block font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[#6E555B] mb-1.5"
              >
                Your Birthday Message
              </label>
              <textarea
                id="guestbook-message"
                rows={3}
                maxLength={1000}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (formError) setFormError(null);
                }}
                disabled={isSubmitting}
                placeholder="Write a warm wish, favourite memory, or little note…"
                className="w-full rounded-lg border border-[#E3D5CE] bg-[#FBF6F0]/60 px-4 py-2.5 font-hand text-xl text-[#2F2024] placeholder:text-[#A48F93] outline-none transition focus:border-[#6B283A] focus:bg-white focus:ring-2 focus:ring-[#E8C5CC]/50 resize-y"
              />
            </div>

            {(formError || syncError) && (
              <div className="rounded-lg border border-[#A63A4E]/30 bg-[#FCEEF1] px-3.5 py-2 text-xs text-[#8C283B] font-medium">
                {formError || syncError}
              </div>
            )}

            {successNote && (
              <div className="rounded-lg border border-[#C9A97E]/45 bg-[#FBF6F0] px-3.5 py-2 text-xs text-[#4F2331] font-medium">
                {successNote}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => void refresh(false)}
                disabled={isRefreshing}
                className="btn-secondary !text-xs !py-2 !px-4 inline-flex items-center gap-1.5 disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin" : ""}`} />
                <span>Refresh Notes</span>
              </button>

              <button
                type="submit"
                disabled={isSubmitting || !name.trim() || !message.trim()}
                className="btn-burgundy !text-sm !py-2.5 !px-6 inline-flex items-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Saving…</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Post Message</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {storageMode === "local" && (
            <p className="mt-4 text-center font-sans text-[11px] text-[#6E555B]">
              Local dev storage active (<code>.shared-data/</code>). Add <code>GITHUB_TOKEN</code> in Vercel to sync across devices online.
            </p>
          )}
        </Reveal>

        {/* Messages Wall */}
        {isLoading ? (
          <div className="flex items-center justify-center py-8 text-[#6E555B] font-sans text-sm gap-2">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Loading shared messages…</span>
          </div>
        ) : messages.length === 0 ? (
          <div className="mx-auto max-w-md rounded-2xl border border-dashed border-[#DFCEC9] bg-white/75 p-8 text-center">
            <p className="font-display italic text-xl text-[#4F2331]">
              No notes pinned yet — leave the very first wish.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {messages.map((item) => (
              <article
                key={item.id}
                className="relative rounded-2xl border border-[#E6D8D3] bg-white p-6 shadow-[0_10px_28px_-14px_rgba(47,32,36,0.12)] text-[#2F2024] transition-transform duration-300 hover:-translate-y-0.5"
              >
                <div className="flex items-start justify-between gap-2 mb-3 pb-2 border-b border-[#F2E9E4]">
                  <div>
                    <h3 className="font-display italic font-medium text-lg text-[#6B283A]">
                      {item.name}
                    </h3>
                    <time className="block font-sans text-[11px] text-[#6E555B]">
                      {formatMessageDate(item.createdAt)}
                    </time>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleDelete(item.id)}
                    disabled={deletingId === item.id}
                    aria-label={`Delete message from ${item.name}`}
                    className="w-7 h-7 rounded-full hover:bg-[#F3E4E6] text-[#8E5B66] hover:text-[#6B283A] flex items-center justify-center cursor-pointer disabled:opacity-40 transition-colors"
                  >
                    {deletingId === item.id ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Trash2 className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                <p className="font-hand text-xl sm:text-2xl text-[#2F2024] leading-snug whitespace-pre-wrap break-words">
                  {item.message}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
