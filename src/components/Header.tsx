import { ShieldAlert } from "lucide-react";
import BrowserExtensionMockup from "./BrowserExtensionMockup";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-gray-800/50 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <ShieldAlert className="w-8 h-8 text-[#00ff41] animate-pulse-fast" />
        <div>
          <h1 className="text-xl font-bold tracking-widest font-mono text-gray-100 glow-text-green">
            SENTINEL<span className="text-[#00ff41]">_AI</span>
          </h1>
          <p className="text-[10px] uppercase text-gray-500 tracking-widest font-mono">
            // Digital_Forensics // SEC_OPS
          </p>
        </div>
      </div>
      
      <div className="flex items-center gap-4 text-xs font-mono">
        <BrowserExtensionMockup />
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#00ff41] animate-pulse"></span>
          <span className="text-[#00ff41]">SYSTEM ONLINE</span>
        </div>
        <div className="px-3 py-1 bg-gray-900 rounded border border-gray-800 text-gray-400">
          NODE: US-EAST-1
        </div>
      </div>
    </header>
  );
}
