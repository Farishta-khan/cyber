"use client";

import { AlertOctagon, CheckCircle, ShieldAlert, AlertTriangle } from "lucide-react";

interface ResultsDashboardProps {
  results: any;
  originalImage: string | null;
}

export default function ResultsDashboard({ results, originalImage }: ResultsDashboardProps) {
  if (!results) return null;

  const {
    threat_analyst,
    domain_intel,
    social_engineering,
    incident_report,
    recovery_advisor,
    visual_anomalies
  } = results;

  const riskColor = 
    incident_report?.severity === "Critical" ? "text-[#ff003c] border-[#ff003c]" :
    incident_report?.severity === "High" ? "text-orange-500 border-orange-500" :
    incident_report?.severity === "Medium" ? "text-yellow-500 border-yellow-500" :
    "text-[#00ff41] border-[#00ff41]";

  return (
    <div className="flex flex-col gap-6 h-full">
      {/* Visual Forensics View */}
      {originalImage && (
        <div className="glass-panel p-4 rounded-lg border border-gray-800/50">
          <h3 className="text-sm font-mono text-gray-400 mb-3 tracking-widest border-b border-gray-800/50 pb-2">
            VISUAL_FORENSICS_ANALYSIS
          </h3>
          <div className="relative w-full rounded overflow-hidden bg-black flex justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={originalImage} alt="Analyzed Threat" className="max-h-[300px] object-contain opacity-80" />
            
            {/* Bounding Boxes */}
            {visual_anomalies?.map((anomaly: any, idx: number) => {
              // Extract coordinates [ymin, xmin, ymax, xmax] normalized to 0-1000 or 0-1
              // We'll assume Gemini returns 0-1000 scale
              const [ymin, xmin, ymax, xmax] = anomaly.box_2d || [0,0,0,0];
              const top = (ymin / 1000) * 100;
              const left = (xmin / 1000) * 100;
              const height = ((ymax - ymin) / 1000) * 100;
              const width = ((xmax - xmin) / 1000) * 100;

              return (
                <div 
                  key={idx}
                  className="absolute border-2 border-[#ff003c] bg-[#ff003c]/20"
                  style={{
                    top: `${top}%`,
                    left: `${left}%`,
                    width: `${width}%`,
                    height: `${height}%`,
                  }}
                >
                  <div className="absolute -top-6 left-0 bg-[#ff003c] text-white text-[9px] font-mono px-1 whitespace-nowrap">
                    {anomaly.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Report */}
      <div className={`glass-panel p-6 rounded-lg border-2 ${riskColor.split(" ")[1]}`}>
        <div className="flex justify-between items-start mb-6 border-b border-gray-800/50 pb-4">
          <div>
            <h2 className="text-2xl font-mono font-bold glow-text-red mb-1">
              INCIDENT REPORT
            </h2>
            <p className="font-mono text-xs text-gray-400 uppercase">
              SEVERITY: <span className={`font-bold ${riskColor.split(" ")[0]}`}>{incident_report?.severity}</span>
            </p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-mono font-bold text-gray-100">
              {threat_analyst?.phishing_probability}%
            </div>
            <p className="font-mono text-[10px] text-gray-500 uppercase tracking-widest">
              THREAT_PROBABILITY
            </p>
          </div>
        </div>

        <div className="space-y-6 text-sm font-sans text-gray-300">
          <div>
            <h4 className="font-mono text-[#00f0ff] text-xs mb-2 tracking-wider">THREAT SUMMARY</h4>
            <p className="bg-gray-900/50 p-3 rounded border border-gray-800">{incident_report?.threat_summary}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="font-mono text-[#00f0ff] text-xs mb-2 tracking-wider">ATTACK VECTOR</h4>
              <div className="bg-gray-900/50 p-3 rounded border border-gray-800 text-xs">
                {incident_report?.attack_vector}
              </div>
            </div>
            <div>
              <h4 className="font-mono text-[#00f0ff] text-xs mb-2 tracking-wider">INDICATORS OF COMPROMISE</h4>
              <ul className="bg-gray-900/50 p-3 rounded border border-gray-800 text-xs space-y-1 list-disc list-inside">
                {incident_report?.indicators_of_compromise?.map((ioc: string, i: number) => (
                  <li key={i}>{ioc}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="font-mono text-[#b026ff] text-xs mb-2 tracking-wider">SOCIAL ENGINEERING</h4>
              <div className="flex flex-wrap gap-2">
                {social_engineering?.tactics_detected?.map((tactic: string, i: number) => (
                  <span key={i} className="px-2 py-1 bg-[#b026ff]/10 text-[#b026ff] border border-[#b026ff]/30 rounded text-[10px] font-mono">
                    {tactic}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-mono text-orange-400 text-xs mb-2 tracking-wider">DOMAIN INTEL</h4>
              <div className="flex flex-wrap gap-2">
                {domain_intel?.fake_domains?.map((domain: string, i: number) => (
                  <span key={i} className="px-2 py-1 bg-orange-500/10 text-orange-400 border border-orange-500/30 rounded text-[10px] font-mono">
                    FAKE: {domain}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-[#00ff41] text-xs mb-2 tracking-wider">RECOVERY / MITIGATION</h4>
            <ol className="bg-[#00ff41]/5 p-4 rounded border border-[#00ff41]/20 text-xs space-y-2 list-decimal list-inside text-[#00ff41]/90">
              {recovery_advisor?.mitigation_steps?.map((step: string, i: number) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
