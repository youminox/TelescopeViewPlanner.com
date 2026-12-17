"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface RecommendedArticle {
  slug: string;
  title: string;
  category: string;
  url: string;
}

interface ChatMsg {
  role: "user" | "assistant";
  content: string;
  recommended_articles?: RecommendedArticle[];
  suggested_options?: string[];
}

const DEFAULT_WELCOME =
  "Hi! Share your telescope aperture and focal length (or your budget and Bortle sky level), and I will calculate exact magnification, field of view, and the best eyepieces, filters, or scopes for Saturn, Jupiter, and deep-sky targets.";

const DEFAULT_SUGGESTIONS = [
  "What eyepieces work best on a Celestron NexStar 8SE for Saturn?",
  "8-inch Dobsonian vs ZWO Seestar S50 for suburban skies",
  "Calculate magnification & TFOV for 130mm f/5 with a 9mm 68° eyepiece",
];

function getVisitorId(): string {
  if (typeof window === "undefined") return "anon";
  let id = localStorage.getItem("tvp_visitor_id");
  if (!id) {
    id = "tvp_" + Math.random().toString(36).slice(2, 11) + Date.now().toString(36);
    localStorage.setItem("tvp_visitor_id", id);
  }
  return id;
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: "assistant",
      content: DEFAULT_WELCOME,
      suggested_options: DEFAULT_SUGGESTIONS,
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (!active || !d?.config) return;
        if (d.config.is_enabled === false) {
          setEnabled(false);
          return;
        }
        if (d.config.welcome_message) {
          setMessages((prev) =>
            prev.length === 1
              ? [
                  {
                    role: "assistant",
                    content: d.config.welcome_message,
                    suggested_options: DEFAULT_SUGGESTIONS,
                  },
                ]
              : prev
          );
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const handler = (e: Event) => {
      const ce = e as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (ce.detail?.prompt) {
        setInput(ce.detail.prompt);
      }
    };
    window.addEventListener(OPEN_CHAT_EVENT, handler);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, handler);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  if (!enabled) return null;

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: getVisitorId(),
          session_id: sessionId,
          page_url: window.location.href,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.session_id) setSessionId(data.session_id);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data?.reply ||
            "I could not reach the astronomy desk right now. Please try again in a moment.",
          recommended_articles: Array.isArray(data?.recommended_articles)
            ? data.recommended_articles
            : [],
          suggested_options: Array.isArray(data?.suggested_options)
            ? data.suggested_options
            : [],
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Connection interrupted. Please retry your optical or telescope question.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function trackClick(art: RecommendedArticle) {
    fetch(CHAT_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "track_click",
        session_id: sessionId,
        visitor_id: getVisitorId(),
        article_slug: art.slug,
        article_title: art.title,
        category: art.category,
        target_url: art.url,
        page_url: window.location.href,
      }),
    }).catch(() => {});
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <div
          data-lenis-prevent
          className="w-[340px] sm:w-[390px] h-[520px] max-h-[80vh] bg-[#161618] border border-[#969369]/60 shadow-2xl flex flex-col overflow-hidden"
        >
          <div className="px-4 py-3 bg-[#1f1f22] border-b border-white/10 flex items-center justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#969369]">
                LIVE OPTICAL DESK · GPT-4O-MINI
              </p>
              <p className="font-display font-bold text-sm text-white">
                TelescopeViewPlanner AI
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close astronomy assistant"
              className="px-2 py-1 font-mono text-xs text-[#a6a6ae] hover:text-white border border-white/10 cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-3 text-sm"
          >
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={
                  m.role === "user"
                    ? "ml-8 bg-[#5a5942] text-[#f5f5f0] p-3 border border-[#969369]/50"
                    : "mr-4 bg-[#222226] text-[#e4e4ea] p-3 border border-white/10"
                }
              >
                <p className="whitespace-pre-wrap leading-relaxed text-[13px]">
                  {m.content}
                </p>

                {m.recommended_articles && m.recommended_articles.length > 0 ? (
                  <div className="mt-2.5 pt-2 border-t border-white/10 space-y-1.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#969369]">
                      Recommended Guides
                    </p>
                    {m.recommended_articles.map((art) => (
                      <a
                        key={art.slug}
                        href={art.url}
                        onClick={() => trackClick(art)}
                        className="block text-xs text-[#57d6ff] hover:underline"
                      >
                        ▸ {art.title}
                      </a>
                    ))}
                  </div>
                ) : null}

                {m.role === "assistant" &&
                idx === messages.length - 1 &&
                m.suggested_options &&
                m.suggested_options.length > 0 ? (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {m.suggested_options.map((opt, oi) => (
                      <button
                        key={oi}
                        type="button"
                        onClick={() => sendMessage(opt)}
                        className="text-left text-[11px] font-mono bg-[#18181a] hover:bg-[#5a5942]/40 border border-white/15 px-2 py-1 text-[#d4d4dc] transition-colors cursor-pointer"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}

            {loading ? (
              <div className="mr-8 bg-[#222226] border border-white/10 p-3 font-mono text-xs text-[#969369]">
                Computing optical telemetry...
              </div>
            ) : null}
          </div>

          <form
            onSubmit={handleSubmit}
            className="p-3 border-t border-white/10 bg-[#1a1a1d] flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about telescopes, eyepieces, FOV..."
              className="flex-1 bg-[#121214] border border-white/15 px-3 py-2 text-xs text-white placeholder-[#7c7c86] focus:outline-none focus:border-[#969369]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="px-3.5 py-2 bg-[#5a5942] hover:bg-[#6e6c4d] disabled:opacity-50 text-white font-mono text-xs uppercase tracking-[0.12em] cursor-pointer"
            >
              Send
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="btn-reticle shadow-2xl"
        >
          <span className="w-2 h-2 rounded-full bg-[#57d6ff]" />
          <span>Optical AI Chat</span>
        </button>
      )}
    </div>
  );
}
