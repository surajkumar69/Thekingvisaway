"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  MessageSquare,
  RotateCcw,
  Send,
  X,
} from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { SITE_META, buildWhatsAppUrl } from "@/data/business";
import {
  CHAT_NODES,
  getCategoryReply,
  getCountryReply,
  matchStaticQuery,
  resolveWhatsAppLink,
  type ChatNode,
  type ChatOption,
} from "@/data/chatbot";

interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
  bullets?: string[];
  disclaimer?: string;
  options?: ChatOption[];
}

function nodeToMessage(node: ChatNode): Message {
  return {
    id: `${node.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    sender: "bot",
    text: node.text,
    bullets: node.bullets,
    disclaimer: node.disclaimer,
    options: node.options,
  };
}

export function StaticChatbot() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    nodeToMessage(CHAT_NODES.welcome),
  ]);
  const [selectedContext, setSelectedContext] = useState<{
    country?: string;
    category?: string;
  }>({});
  const scrollEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      scrollEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [messages, open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function pushUserAndBot(userLabel: string, botNode: ChatNode) {
    setMessages((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        sender: "user",
        text: userLabel,
      },
      nodeToMessage(botNode),
    ]);
  }

  function handleOptionClick(opt: ChatOption) {
    if (opt.action === "route") {
      setOpen(false);
      router.push(opt.value);
      return;
    }

    if (opt.action === "whatsapp") {
      const url = resolveWhatsAppLink(opt.value);
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }

    if (opt.action === "country") {
      setSelectedContext((c) => ({ ...c, country: opt.label }));
      pushUserAndBot(`Country: ${opt.label}`, getCountryReply(opt.value));
      return;
    }

    if (opt.action === "category") {
      setSelectedContext((c) => ({ ...c, category: opt.label }));
      pushUserAndBot(`Category: ${opt.label}`, getCategoryReply(opt.value));
      return;
    }

    const next = CHAT_NODES[opt.value] || CHAT_NODES.welcome;
    pushUserAndBot(opt.label, next);
  }

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    setInput("");
    const reply = matchStaticQuery(trimmed);
    pushUserAndBot(trimmed, reply);
  }

  function handleReset() {
    setSelectedContext({});
    setMessages([nodeToMessage(CHAT_NODES.welcome)]);
  }

  const contextWhatsappMessage = [
    "Hello The King Visa Way, I would like personal visa assistance.",
    selectedContext.country ? `Destination: ${selectedContext.country}` : "",
    selectedContext.category ? `Visa Category: ${selectedContext.category}` : "",
  ]
    .filter(Boolean)
    .join(" | ");

  const footerWaHref = buildWhatsAppUrl(
    contextWhatsappMessage,
    selectedContext.country?.toLowerCase().includes("canada") ? "canada" : "ludhiana"
  );

  return (
    <div className="fixed bottom-5 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {/* Animated Static Chatbot Window */}
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label="The King Visa Way Helpdesk"
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.95 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-[min(560px,calc(100svh-120px))] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_24px_70px_rgba(6,37,81,0.22)]"
          >
            {/* Header */}
            <header className="flex items-center justify-between bg-gradient-to-r from-[#062551] to-[#0B5ED7] px-4 py-3.5 text-white">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white p-1 shadow-sm">
                  <Image
                    src={SITE_META.logoPath}
                    alt="The King Visa Way"
                    width={36}
                    height={36}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="leading-tight">
                  <p className="text-sm font-extrabold tracking-tight">
                    Visa Helpdesk
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-sky-100">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    Quick Guide · Instant Answers
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Restart chat"
                  title="Restart chat"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-white/80 transition-colors hover:bg-white/15 hover:text-white"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close visa helpdesk"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-white/80 transition-colors hover:bg-white/15 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </header>

            {/* Messages Area */}
            <div
              data-lenis-prevent
              className="flex-1 space-y-4 overflow-y-auto bg-[#F8FAFC] p-4"
            >
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className={`flex flex-col ${
                    msg.sender === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[90%] rounded-2xl px-4 py-3 text-[13px] leading-relaxed shadow-sm ${
                      msg.sender === "user"
                        ? "rounded-br-sm bg-[#0B5ED7] font-medium text-white"
                        : "rounded-bl-sm border border-slate-200 bg-white text-[#062551]"
                    }`}
                  >
                    <p>{msg.text}</p>

                    {msg.bullets && msg.bullets.length > 0 && (
                      <ul className="mt-2.5 space-y-1.5 border-t border-slate-100 pt-2.5 text-xs text-slate-700">
                        {msg.bullets.map((b, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C59D4B]" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {msg.disclaimer && (
                      <p className="mt-2.5 rounded-lg bg-[#FDF8EC] px-2.5 py-1.5 text-[11px] font-medium text-[#8B6A21]">
                        {msg.disclaimer}
                      </p>
                    )}
                  </div>

                  {/* Clickable Interactive Decision-Tree Options */}
                  {msg.options && msg.options.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {msg.options.map((opt, idx) => (
                        <button
                          key={`${msg.id}-opt-${idx}`}
                          type="button"
                          onClick={() => handleOptionClick(opt)}
                          className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-left text-[11.5px] font-semibold transition-all ${
                            opt.variant === "whatsapp"
                              ? "bg-[#25D366] text-white shadow-sm hover:bg-[#1EB958]"
                              : opt.variant === "primary"
                              ? "bg-[#062551] text-white hover:bg-[#0B5ED7]"
                              : "border border-slate-200 bg-white text-[#062551] hover:border-[#0B5ED7] hover:bg-[#EFF6FF] hover:text-[#0B5ED7]"
                          }`}
                        >
                          {opt.variant === "whatsapp" && (
                            <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                          )}
                          <span>{opt.label}</span>
                          {opt.action === "route" && (
                            <ArrowUpRight className="h-3 w-3 shrink-0" />
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
              <div ref={scrollEndRef} />
            </div>

            {/* Persistent WhatsApp Personal Assistance Bar + Static Keyword Input */}
            <div className="border-t border-slate-200 bg-white p-3">
              <form onSubmit={handleSend} className="flex items-center gap-2">
                <label htmlFor="static-chatbot-input" className="visually-hidden">
                  Type a keyword such as Australia, Canada, Documents, or Offices
                </label>
                <input
                  id="static-chatbot-input"
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type a topic (e.g., Australia, fees)..."
                  className="flex-1 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-xs text-[#062551] placeholder:text-slate-400 focus:border-[#0B5ED7] focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0B5ED7] text-white transition-colors hover:bg-[#062551]"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>

              <a
                href={footerWaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-3.5 py-2 text-[11.5px] font-bold text-white transition-colors hover:bg-[#1EB958]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>Need Personal Assistance? Chat on WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Clean Floating Action Cluster (No Overlap) */}
      <div className="flex items-center gap-2.5">
        {!open && (
          <motion.a
            href={footerWaHref}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Direct WhatsApp enquiry"
            title="WhatsApp Us"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_24px_rgba(37,211,102,0.4)] transition-colors hover:bg-[#1EB958]"
          >
            <WhatsAppIcon className="h-6 w-6" />
          </motion.a>
        )}

        <motion.button
          type="button"
          onClick={() => setOpen((v) => !v)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-expanded={open}
          aria-label={open ? "Close visa helpdesk chat" : "Open visa helpdesk chat"}
          className="relative flex items-center gap-2.5 rounded-full border border-[#C59D4B]/50 bg-[#062551] px-4 py-3 text-white shadow-[0_12px_30px_rgba(6,37,81,0.35)] transition-colors hover:bg-[#0B5ED7]"
        >
          {!open && (
            <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500" />
            </span>
          )}
          {open ? (
            <X className="h-5 w-5" />
          ) : (
            <MessageSquare className="h-5 w-5 text-[#F5DE98]" />
          )}
          <span className="text-xs font-bold uppercase tracking-[0.1em]">
            {open ? "Close" : "Visa Guide"}
          </span>
        </motion.button>
      </div>
    </div>
  );
}
