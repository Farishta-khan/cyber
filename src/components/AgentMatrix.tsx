"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Circle, Loader2 } from "lucide-react";

interface AgentMatrixProps {
  isScanning: boolean;
  isComplete: boolean;
}

const AGENTS = [
  { id: 1, name: "THREAT_ANALYST_AI", domain: "PHISHING_DETECTION" },
  { id: 2, name: "DOMAIN_INTEL_AI", domain: "URL_OBFUSCATION" },
  { id: 3, name: "SOC_ENG_AI", domain: "MANIPULATION_TACTICS" },
  { id: 4, name: "INCIDENT_REP_AI", domain: "REPORT_GENERATION" },
  { id: 5, name: "RECOVERY_ADV_AI", domain: "MITIGATION_STEPS" },
];

export default function AgentMatrix({ isScanning, isComplete }: AgentMatrixProps) {
  const [activeAgents, setActiveAgents] = useState<number[]>([]);
  const [completedAgents, setCompletedAgents] = useState<number[]>([]);

  useEffect(() => {
    if (!isScanning && !isComplete) {
      setActiveAgents([]);
      setCompletedAgents([]);
      return;
    }

    if (isComplete) {
      setActiveAgents([]);
      setCompletedAgents(AGENTS.map(a => a.id));
      return;
    }

    if (isScanning) {
      // Simulate stagger effect
      setActiveAgents([1, 2, 3]); // Parallel phase
      
      const t1 = setTimeout(() => {
        setCompletedAgents(prev => [...prev, 1, 2]);
        setActiveAgents([3, 4]);
      }, 2000);
      
      const t2 = setTimeout(() => {
        setCompletedAgents(prev => [...prev, 3]);
        setActiveAgents([4, 5]);
      }, 4000);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [isScanning, isComplete]);

  return (
    <div className="glass-panel p-6 rounded-lg border border-gray-800/50">
      <h3 className="text-sm font-mono text-gray-400 mb-4 tracking-widest border-b border-gray-800/50 pb-2">
        AGENT_SWARM_STATUS
      </h3>
      
      <div className="space-y-3">
        {AGENTS.map((agent) => {
          const isActive = activeAgents.includes(agent.id);
          const isDone = completedAgents.includes(agent.id);
          const isPending = !isActive && !isDone;

          return (
            <div 
              key={agent.id} 
              className={`flex items-center justify-between p-3 rounded font-mono text-xs border transition-colors ${
                isDone ? "border-[#00ff41]/30 bg-[#00ff41]/5 text-[#00ff41]" :
                isActive ? "border-[#00f0ff]/50 bg-[#00f0ff]/10 text-[#00f0ff]" :
                "border-gray-800/50 bg-gray-900/30 text-gray-600"
              }`}
            >
              <div className="flex items-center gap-3">
                {isDone ? (
                  <CheckCircle2 size={16} />
                ) : isActive ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <Circle size={16} />
                )}
                <div>
                  <div className="font-bold">{agent.name}</div>
                  <div className={`text-[9px] mt-0.5 ${isActive ? "text-[#00f0ff]/70" : "opacity-50"}`}>
                    // {agent.domain}
                  </div>
                </div>
              </div>
              
              <div className="text-[10px] tracking-wider">
                {isDone ? "COMPLETE" : isActive ? "ANALYZING..." : "STANDBY"}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
