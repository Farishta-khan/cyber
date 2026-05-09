"use client";

import { useState } from "react";
import { MessageSquare, X, Send, Bot, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: string, content: string}[]>([
    { role: "assistant", content: "SentinelAI Assistant online. Ask me to analyze an email, check a URL, or explain a threat." }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const newMsg = { role: "user", content: input };
    const newMessages = [...messages, newMsg];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages })
      });
      
      const data = await res.json();
      if (data.content) {
        setMessages([...newMessages, { role: "assistant", content: data.content }]);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 p-4 rounded-full bg-[#00f0ff]/10 border border-[#00f0ff]/30 text-[#00f0ff] hover:bg-[#00f0ff]/20 hover:scale-105 transition-all shadow-[0_0_15px_rgba(0,240,255,0.3)] z-40 ${isOpen ? 'hidden' : 'block'}`}
      >
        <MessageSquare size={24} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 w-80 sm:w-96 h-[500px] glass-panel border border-gray-800/80 rounded-lg shadow-2xl flex flex-col z-50 overflow-hidden"
          >
            <div className="bg-gray-900/80 p-4 border-b border-gray-800 flex justify-between items-center">
              <div className="flex items-center gap-2 text-[#00f0ff]">
                <Bot size={20} />
                <h3 className="font-mono text-sm font-bold glow-text-blue">AI_ASSISTANT</h3>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white transition">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((m, i) => (
                <div key={i} className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {m.role === 'assistant' && (
                    <div className="w-8 h-8 rounded bg-gray-800 flex items-center justify-center shrink-0 border border-gray-700">
                      <Bot size={16} className="text-[#00f0ff]" />
                    </div>
                  )}
                  <div className={`p-3 rounded max-w-[80%] text-sm font-sans ${
                    m.role === 'user' 
                      ? 'bg-[#00f0ff]/20 border border-[#00f0ff]/30 text-white rounded-br-none' 
                      : 'bg-gray-900 border border-gray-800 text-gray-200 rounded-bl-none'
                  }`}>
                    {m.content}
                  </div>
                  {m.role === 'user' && (
                    <div className="w-8 h-8 rounded bg-gray-800 flex items-center justify-center shrink-0 border border-gray-700">
                      <User size={16} className="text-gray-400" />
                    </div>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-3 justify-start">
                  <div className="w-8 h-8 rounded bg-gray-800 flex items-center justify-center shrink-0 border border-gray-700">
                    <Bot size={16} className="text-[#00f0ff]" />
                  </div>
                  <div className="p-3 rounded bg-gray-900 border border-gray-800 text-gray-200 rounded-bl-none flex items-center gap-1">
                    <span className="w-2 h-2 bg-[#00f0ff] rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-[#00f0ff] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                    <span className="w-2 h-2 bg-[#00f0ff] rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                  </div>
                </div>
              )}
            </div>

            <form onSubmit={sendMessage} className="p-3 bg-gray-900/80 border-t border-gray-800 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Message SentinelAI..."
                className="flex-1 bg-gray-950 border border-gray-800 rounded px-3 py-2 text-sm font-sans focus:outline-none focus:border-[#00f0ff] text-white"
              />
              <button 
                type="submit"
                disabled={!input.trim() || isLoading}
                className="p-2 bg-[#00f0ff]/10 text-[#00f0ff] rounded border border-[#00f0ff]/30 hover:bg-[#00f0ff]/20 disabled:opacity-50 transition"
              >
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
