"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const nodes = [
  { id: 1, x: 20, y: 30, label: "US-EAST" },
  { id: 2, x: 80, y: 40, label: "EU-WEST" },
  { id: 3, x: 50, y: 70, label: "SA-EAST" },
  { id: 4, x: 75, y: 20, label: "EU-NORTH" },
  { id: 5, x: 15, y: 60, label: "US-WEST" },
  { id: 6, x: 85, y: 75, label: "AF-SOUTH" },
  { id: 7, x: 40, y: 20, label: "CA-CENTRAL" },
  { id: 8, x: 90, y: 50, label: "ME-SOUTH" },
];

export default function ThreatNetwork() {
  const [attacks, setAttacks] = useState<{ id: number; from: number; to: number }[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const from = Math.floor(Math.random() * nodes.length);
      let to = Math.floor(Math.random() * nodes.length);
      while (to === from) {
        to = Math.floor(Math.random() * nodes.length);
      }
      
      const newAttack = { id: Date.now(), from, to };
      setAttacks((prev) => [...prev.slice(-4), newAttack]); // Keep last 5 attacks
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-[300px] bg-[#030712] rounded-lg border border-gray-800/50 overflow-hidden glass-panel">
      {/* Background Grid */}
      <div className="absolute inset-0" style={{ 
        backgroundImage: 'radial-gradient(#1f2937 1px, transparent 1px)', 
        backgroundSize: '20px 20px',
        opacity: 0.3
      }}></div>
      
      {/* Scanning Line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-[#00ff41] opacity-50 shadow-[0_0_20px_#00ff41] blur-[1px]" 
           style={{ animation: 'scan 4s linear infinite' }}></div>

      <div className="absolute top-4 left-4 z-10">
        <h3 className="font-mono text-xs text-[#00ff41] tracking-widest glow-text-green">GLOBAL THREAT MAP</h3>
        <p className="font-mono text-[10px] text-gray-500">LIVE SENSOR DATA</p>
      </div>

      <svg className="absolute inset-0 w-full h-full">
        {/* Nodes */}
        {nodes.map((node) => (
          <g key={node.id}>
            <circle
              cx={`${node.x}%`}
              cy={`${node.y}%`}
              r="4"
              className="fill-gray-600"
            />
            <circle
              cx={`${node.x}%`}
              cy={`${node.y}%`}
              r="12"
              className="fill-none stroke-gray-700/50"
              strokeWidth="1"
            />
            <text
              x={`${node.x}%`}
              y={`${node.y + 6}%`}
              textAnchor="middle"
              className="fill-gray-500 font-mono text-[8px] uppercase tracking-wider"
            >
              {node.label}
            </text>
          </g>
        ))}

        {/* Attack Lines */}
        {attacks.map((attack) => {
          const fromNode = nodes[attack.from];
          const toNode = nodes[attack.to];
          
          return (
            <motion.line
              key={attack.id}
              x1={`${fromNode.x}%`}
              y1={`${fromNode.y}%`}
              x2={`${toNode.x}%`}
              y2={`${toNode.y}%`}
              stroke="#ff003c"
              strokeWidth="2"
              className="drop-shadow-[0_0_8px_rgba(255,0,60,0.8)]"
              initial={{ pathLength: 0, opacity: 1 }}
              animate={{ pathLength: 1, opacity: 0 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
          );
        })}
      </svg>
    </div>
  );
}
