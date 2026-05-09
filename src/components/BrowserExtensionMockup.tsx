"use client";

import { useState } from "react";
import { ShieldCheck, ShieldAlert, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function BrowserExtensionMockup() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 bg-gray-900 hover:bg-gray-800 rounded border border-gray-700 transition"
      >
        <ShieldCheck size={16} className="text-[#00ff41]" />
        <span className="font-mono text-xs text-gray-300 hidden sm:inline">EXTENSION_ACTIVE</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute top-full right-0 mt-2 w-72 glass-panel border border-gray-700 rounded-lg shadow-xl overflow-hidden z-50"
          >
            <div className="bg-gradient-to-r from-red-900/50 to-gray-900 p-3 border-b border-red-500/30 flex justify-between items-start">
              <div className="flex items-center gap-2 text-[#ff003c]">
                <ShieldAlert size={18} className="animate-pulse" />
                <span className="font-mono text-xs font-bold">SENTINEL_WARNING</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">
                <X size={16} />
              </button>
            </div>
            
            <div className="p-4 bg-gray-900/90">
              <p className="font-sans text-sm text-gray-200 mb-3">
                This page has been flagged for <strong>Credential Harvesting</strong>. It is mimicking a known financial institution.
              </p>
              
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-xs font-mono border-b border-gray-800 pb-1">
                  <span className="text-gray-400">Threat Level:</span>
                  <span className="text-[#ff003c] font-bold">CRITICAL</span>
                </div>
                <div className="flex justify-between text-xs font-mono border-b border-gray-800 pb-1">
                  <span className="text-gray-400">Domain Intel:</span>
                  <span className="text-orange-400">Typosquatting</span>
                </div>
              </div>

              <button className="w-full py-2 bg-red-500/20 hover:bg-red-500/40 text-red-400 border border-red-500/50 rounded font-mono text-xs font-bold transition">
                LEAVE PAGE IMMEDIATELY
              </button>
              <button className="w-full mt-2 py-2 text-gray-500 hover:text-gray-300 font-mono text-[10px] uppercase transition">
                Ignore Warning (Not Recommended)
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
