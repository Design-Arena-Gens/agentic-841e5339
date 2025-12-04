/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Mic, SendHorizonal, Sparkles } from "lucide-react";

const API_KEY = "AIzaSyD-4Z4f9OnsQX401JYD7voAyT-ggKXbDE4";

type Sender = "user" | "assistant";

type ChatMessage = {
  id: string;
  sender: Sender;
  content: string;
  timestamp: string;
};

const baseMessages: ChatMessage[] = [
  {
    id: "m-1",
    sender: "assistant",
    content:
      "Hello, I’m BACIR AI. I’m ready to help you analyse data, plan your day, or tackle any strategic challenge. How would you like to begin?",
    timestamp: "09:41"
  },
  {
    id: "m-2",
    sender: "user",
    content:
      "Design a productivity routine that keeps me focused on deep work while leaving room for creative exploration in the evenings.",
    timestamp: "09:42"
  },
  {
    id: "m-3",
    sender: "assistant",
    content:
      "Absolutely. I’m drafting a routine that locks in deep work blocks, integrates reflective checkpoints, and reserves evenings for high-energy experiments. Give me a moment…",
    timestamp: "09:42"
  }
];

const hologramRings = [12, 20, 32];

const typingDots = [0, 1, 2];

function useCyclingMessage(initialMessages: ChatMessage[]) {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const typingTimeout = setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: "m-4",
          sender: "assistant",
          content:
            "Here’s your tailored flow:\n\n• 07:00 — Integrate sunrise mindfulness to prime focus.\n• 08:00-11:30 — Deep work sprints with 5-minute neural resets every 55 minutes.\n• 12:30 — AI-guided review of morning progress.\n• 13:30-16:00 — Collaborative sessions or adaptive learning.\n• 18:00 — Creative playground: explore, prototype, journal discoveries.\n\nI can keep refining this as your habits unlock new insights.",
          timestamp: "09:43"
        }
      ]);
      setIsTyping(false);
    }, 2400);

    return () => clearTimeout(typingTimeout);
  }, []);

  return { messages, isTyping };
}

function MessageBubble({ message }: { message: ChatMessage }) {
  const alignRight = message.sender === "user";
  const bubbleClasses = alignRight ? "user-gradient message-glow" : "ai-gradient";

  const body = message.content.split("\n").map((segment, index) => {
    if (segment.startsWith("•")) {
      return (
        <motion.li
          key={`${message.id}-bullet-${index}`}
          initial={{ opacity: 0, x: alignRight ? 10 : -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.08 * index, duration: 0.32 }}
          className="leading-relaxed text-sm md:text-base"
        >
          {segment}
        </motion.li>
      );
    }
    return (
      <motion.p
          key={`${message.id}-paragraph-${index}`}
          initial={{ opacity: 0, x: alignRight ? 10 : -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.04 * index, duration: 0.28 }}
          className="leading-relaxed text-sm md:text-base whitespace-pre-line"
        >
          {segment}
      </motion.p>
    );
  });

  return (
    <motion.div
      layout
      className={`flex w-full flex-col gap-2 ${alignRight ? "items-end" : "items-start"}`}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div
        className={`max-w-[85%] rounded-3xl px-5 py-4 text-sm md:text-base shadow-lg ${
          alignRight ? "rounded-br-md" : "rounded-bl-md"
        } ${bubbleClasses}`}
      >
        {message.content.includes("•") ? (
          <ul className="ml-1 grid gap-2 text-sm md:text-base">{body}</ul>
        ) : (
          <div className="grid gap-3 text-sm md:text-base">{body}</div>
        )}
      </div>
      <span className="text-xs font-light uppercase tracking-[0.22rem] text-white/30">
        {message.timestamp}
      </span>
    </motion.div>
  );
}

function TypingIndicator() {
  return (
    <div className="ai-gradient shadow-soft-neon ml-2 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs uppercase tracking-[0.24rem] text-white/70">
      <Sparkles size={16} className="animate-pulse" />
      <span>Formulating</span>
      <div className="flex items-center gap-1">
        {typingDots.map((dot) => (
          <span
            key={dot}
            className="inline-block h-1.5 w-1.5 rounded-full bg-white/70 animate-typing-dot"
            style={{ animationDelay: `${dot * 150}ms` }}
          />
        ))}
      </div>
    </div>
  );
}

export default function Page() {
  const { messages, isTyping } = useCyclingMessage(baseMessages);
  const scrollRef = useRef<HTMLDivElement>(null);
  const messageRefs = useMemo(() => new Map<string, HTMLDivElement>(), []);

  useEffect(() => {
    const lastMessage = messages[messages.length - 1];
    if (!lastMessage) return;

    const handle = requestAnimationFrame(() => {
      const container = scrollRef.current;
      const node = messageRefs.get(lastMessage.id);
      if (container && node) {
        container.scrollTop = node.offsetTop - container.offsetTop;
      } else if (container) {
        container.scrollTop = container.scrollHeight;
      }
    });

    return () => cancelAnimationFrame(handle);
  }, [messages, messageRefs]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 py-8 sm:py-10">
      <div className="glass-panel relative flex h-[90vh] w-full max-w-[420px] flex-col overflow-hidden rounded-[32px] border border-white/5 p-0 sm:max-w-[460px]">
        <div className="absolute inset-0 -z-10 bg-grid-glow opacity-50" />
        <div className="pointer-events-none absolute -left-28 top-16 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(69,163,255,0.45),transparent)] blur-2xl" />
        <div className="pointer-events-none absolute -right-24 bottom-10 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(69,163,255,0.25),transparent)] blur-2xl" />

        <header className="z-10 flex flex-col items-center gap-4 px-6 pb-4 pt-7">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="relative flex h-28 w-28 items-center justify-center rounded-full">
              <motion.div
                className="holo-avatar absolute inset-0 rounded-full"
                animate={{ scale: [1, 1.04, 1], rotate: [0, 4, -2, 0] }}
                transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
              />
              <motion.div
                className="relative flex h-full w-full items-center justify-center rounded-full bg-bacir-glow/60 backdrop-blur-xl"
                animate={{ scale: [1, 1.05, 0.98, 1] }}
                transition={{ duration: 5.8, ease: "easeInOut", repeat: Infinity }}
              >
                <div className="relative flex items-center justify-center">
                  <motion.div
                    className="absolute h-16 w-16 rounded-full border border-bacir-blue/40"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 16, ease: "linear", repeat: Infinity }}
                  />
                  {hologramRings.map((size, index) => (
                    <motion.div
                      key={size}
                      className="absolute rounded-full border border-bacir-blue/30"
                      style={{ height: size, width: size }}
                      animate={{ opacity: [0.35, 0.8, 0.4], scale: [0.95, 1.05, 0.95] }}
                      transition={{
                        duration: 3.5 + index * 0.8,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                  ))}
                  <Sparkles className="relative h-8 w-8 text-bacir-blue" strokeWidth={1.5} />
                </div>
              </motion.div>
            </div>
            <div className="text-center">
              <h1 className="text-2xl font-semibold tracking-[0.15em] text-white">
                BACIR AI
              </h1>
              <p className="mt-2 text-sm uppercase tracking-[0.35em] text-white/55">
                Your Smart Universal Assistant
              </p>
            </div>
          </motion.div>
        </header>

        <div className="neon-divider mx-6 mb-4" />

        <section
          ref={scrollRef}
          className="conversation-gradient relative z-10 flex-1 overflow-y-auto px-6 pb-6"
        >
          <div className="absolute inset-x-6 top-0 h-16 bg-gradient-to-b from-bacir-deep via-transparent to-transparent pointer-events-none" />
          <div className="absolute inset-x-6 bottom-0 h-16 bg-gradient-to-t from-bacir-deep via-transparent to-transparent pointer-events-none" />
          <div className="grid gap-6 py-4">
            {messages.map((message) => (
              <div
                key={message.id}
                ref={(node) => {
                  if (node) {
                    messageRefs.set(message.id, node);
                  } else {
                    messageRefs.delete(message.id);
                  }
                }}
              >
                <MessageBubble message={message} />
              </div>
            ))}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <TypingIndicator />
              </motion.div>
            )}
          </div>
        </section>

        <footer className="relative z-20 mt-auto px-6 pb-6">
          <div className="input-glow flex items-center gap-3 rounded-full border border-bacir-blue/30 bg-bacir-slate/60 px-4 py-3">
            <input
              type="text"
              placeholder="Write your message…"
              className="flex-1 bg-transparent text-sm text-white placeholder:text-white/45 focus:outline-none"
              readOnly
            />
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Record voice message"
                className="grid h-10 w-10 place-items-center rounded-full border border-bacir-blue/30 bg-bacir-glow/60 text-white hover:border-bacir-blue/60 transition"
              >
                <Mic size={18} />
              </button>
              <button
                type="button"
                aria-label="Send message"
                className="grid h-10 w-10 place-items-center rounded-full bg-bacir-blue text-bacir-deep shadow-neon transition hover:scale-110"
              >
                <SendHorizonal size={18} />
              </button>
            </div>
          </div>
          <p className="mt-4 text-center text-[10px] uppercase tracking-[0.25em] text-white/30">
            Secure neural interface · Encrypted internally · Powered by BACIR Core
          </p>
        </footer>
      </div>
    </main>
  );
}
