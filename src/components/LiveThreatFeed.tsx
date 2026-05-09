"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, ShieldX, TerminalSquare } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const THREAT_TEMPLATES = [
  { msg: "New phishing campaign detected", type: "phishing", level: "high" },
  { msg: "Fake banking scam spreading", type: "scam", level: "critical" },
  { msg: "Credential harvesting on unknown TLD", type: "domain", level: "medium" },
  { msg: "Urgency manipulation text intercepted", type: "social", level: "low" },
  { msg: "Malicious payload blocked at gateway", type: "malware", level: "high" },
  { msg: "Suspicious login attempt blocked", type: "auth", level: "medium" },
];

function getIcon(type: string) {
  switch (type) {
    case "phishing": return <AlertTriangle size={14} className="text-[#ff003c]" />;
    case "scam": return <ShieldX size={14} className="text-[#ff003c]" />;
    case "domain": return <TerminalSquare size={14} className="text-[#b026ff]" />;
    default: return <AlertTriangle size={14} className="text-[#00f0ff]" />;
  }
}

function getColor(level: string) {
  switch (level) {
    case "critical": return "text-[#ff003c] border-[#ff003c]/30";
    case "high": return "text-orange-500 border-orange-500/30";
    case "medium": return "text-yellow-500 border-yellow-500/30";
    default: return "text-[#00ff41] border-[#00ff41]/30";
  }
}

export default function LiveThreatFeed() {
  const [feed, setFeed] = useState<any[]>([]);

  useEffect(() => {
    // Initial feed
    const initial = Array.from({ length: 4 }).map((_, i) => ({
      id: `init-${i}`,
      ...THREAT_TEMPLATES[Math.floor(Math.random() * THREAT_TEMPLATES.length)],
      time: new Date().toLocaleTimeString(),
    }));
    setFeed(initial);

    const interval = setInterval(() => {
      const newThreat = {
        id: `threat-${Date.now()}`,
        ...THREAT_TEMPLATES[Math.floor(Math.random() * THREAT_TEMPLATES.length)],
        time: new Date().toLocaleTimeString(),
      };
      setFeed((prev) => [newThreat, ...prev].slice(0, 5));
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-[300px] bg-[#030712] rounded-lg border border-gray-800/50 p-4 glass-panel flex flex-col relative overflow-hidden">
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-800/50">
        <div>
          <h3 className="font-mono text-xs text-[#00f0ff] tracking-widest glow-text-blue">LIVE THREAT FEED</h3>
          <p className="font-mono text-[10px] text-gray-500">REAL-TIME TELEMETRY</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00f0ff] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00f0ff]"></span>
          </span>
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-2 overflow-hidden">
        <AnimatePresence>
          {feed.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`flex items-start gap-3 p-2 rounded bg-gray-900/50 border ${getColor(item.level)}`}
            >
              <div className="mt-0.5">{getIcon(item.type)}</div>
              <div className="flex-1">
                <p className="font-mono text-xs text-gray-200">{item.msg}</p>
                <p className="font-mono text-[9px] text-gray-500 mt-1 uppercase">
                  DETECTED: {item.time} // LVL: {item.level}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
