"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Sparkles, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import { processQuery, ChatMessage } from "@/lib/knowledgeEngine";

const SUGGESTION_CHIPS = [
  "Membership",
  "How to Join",
  "Rotaract Rules",
  "Our Projects",
  "Club Executives",
  "Upcoming Events",
  "Contact Club",
];

export function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Greetings! I am the official AI Assistant for the Rotaract Club of Coimbatore Millennium. Ask me about our club leadership, membership dues, signature projects, events, or official Rotaract policies.",
      source: "Rotaract Club of Coimbatore Millennium",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const handleSendQuery = async (queryText: string) => {
    if (!queryText.trim() || isTyping) return;

    const userMsg: ChatMessage = { role: "user", content: queryText };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    const result = await processQuery(queryText, [...messages, userMsg]);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: result.answer,
          source: result.source,
        },
      ]);
      setIsTyping(false);
    }, 400);
  };

  const handleSend = () => {
    handleSendQuery(input);
  };

  return (
    <>
      <div className="fixed bottom-8 right-8 z-50 hidden md:block">
        <AnimatePresence>
          {!isOpen && (
            <motion.button
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              onClick={() => setIsOpen(true)}
              className="w-14 h-14 rounded-full bg-millennium-accent text-millennium-dark flex items-center justify-center shadow-[0_0_20px_rgba(255,209,102,0.4)] hover:scale-110 transition-transform relative group"
            >
              <MessageSquare size={24} />
              <div className="absolute inset-0 rounded-full border border-millennium-accent animate-ping opacity-50" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-8 right-8 z-50 w-[360px] h-[530px] bg-[#0c1a32] border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 border-b border-white/10 flex items-center justify-between bg-white/5">
              <div className="flex items-center gap-2">
                <Sparkles className="text-millennium-accent" size={20} />
                <span className="font-semibold text-white">Millennium AI Assistant</span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/50 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Suggestion Chips */}
            <div className="p-2 border-b border-white/5 bg-white/[0.02] flex gap-1.5 overflow-x-auto hide-scrollbar">
              {SUGGESTION_CHIPS.map((chip) => (
                <button
                  key={chip}
                  onClick={() => handleSendQuery(chip)}
                  className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-white/5 border border-white/10 text-white/70 hover:text-millennium-accent hover:border-millennium-accent/40 whitespace-nowrap transition-colors"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Messages */}
            <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-3 hide-scrollbar">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={cn(
                    "max-w-[88%] rounded-2xl p-3 text-sm flex flex-col gap-1.5",
                    msg.role === "user"
                      ? "bg-millennium-accent text-millennium-dark self-end rounded-tr-sm"
                      : "bg-white/10 text-white self-start rounded-tl-sm"
                  )}
                >
                  <p className="whitespace-pre-line leading-relaxed">{msg.content}</p>
                  {msg.source && msg.role === "assistant" && (
                    <div className="flex items-center gap-1 text-[10px] text-white/50 border-t border-white/10 pt-1 mt-0.5">
                      <BookOpen size={10} className="text-millennium-accent" />
                      <span>Source: {msg.source}</span>
                    </div>
                  )}
                </div>
              ))}
              {isTyping && (
                <div className="bg-white/10 text-white/60 text-xs self-start rounded-2xl px-3 py-2 animate-pulse">
                  Thinking...
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-3 border-t border-white/10 bg-[#0c1a32]">
              <div className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Ask about Rotaract, dues, events..."
                  className="w-full bg-white/5 border border-white/10 rounded-full py-2.5 pl-4 pr-12 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-millennium-accent"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isTyping}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-millennium-accent text-millennium-dark flex items-center justify-center disabled:opacity-50 transition-opacity"
                >
                  <Send size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
