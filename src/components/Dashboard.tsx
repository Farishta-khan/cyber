"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { UploadCloud, FileText, X, ScanSearch, Terminal } from "lucide-react";
import AgentMatrix from "./AgentMatrix";
import ResultsDashboard from "./ResultsDashboard";

export default function Dashboard() {
  const [textInput, setTextInput] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [results, setResults] = useState<any | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles && acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
      setPreviewUrl(URL.createObjectURL(acceptedFiles[0]));
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    maxFiles: 1,
  });

  const handleClearFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFile(null);
    setPreviewUrl(null);
  };

  const loadSample = () => {
    setTextInput("URGENT: Your account has been suspended! Click here immediately to verify your identity: http://secure-auth-update-login.com/verify or your funds will be frozen within 24 hours.");
  };

  const handleAnalyze = async () => {
    if (!textInput && !file) return;
    
    setIsScanning(true);
    setResults(null);

    try {
      const formData = new FormData();
      if (textInput) formData.append("text", textInput);
      if (file) formData.append("image", file);

      // We simulate backend parsing here and hit our real API
      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Analysis failed");

      const data = await response.json();
      setResults(data);
    } catch (error) {
      console.error(error);
      alert("Error during analysis. Is Gemini API key set?");
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Left Column: Input Panel */}
      <div className="flex flex-col gap-6">
        <div className="glass-panel p-6 rounded-lg border border-gray-800/50">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-mono font-bold glow-text-blue text-[#00f0ff] flex items-center gap-2">
              <Terminal size={18} />
              DATA_INGESTION_PANEL
            </h2>
            <button 
              onClick={loadSample}
              className="text-[10px] font-mono border border-gray-700 px-2 py-1 rounded text-gray-400 hover:text-[#00ff41] hover:border-[#00ff41] transition"
            >
              LOAD_SAMPLE_PAYLOAD
            </button>
          </div>

          <textarea
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            placeholder="Paste suspicious email, SMS, or URL here..."
            className="w-full h-32 bg-gray-950/50 border border-gray-800 rounded p-3 text-sm font-mono focus:border-[#00f0ff] focus:outline-none focus:ring-1 focus:ring-[#00f0ff] resize-none mb-4"
          />

          <div 
            {...getRootProps()} 
            className={`border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer transition ${
              isDragActive ? "border-[#00f0ff] bg-[#00f0ff]/5" : "border-gray-800 hover:border-gray-600"
            } ${previewUrl ? "border-solid border-gray-700 p-2" : ""}`}
          >
            <input {...getInputProps()} />
            
            {previewUrl ? (
              <div className="relative w-full h-48 rounded bg-black/50 flex items-center justify-center group overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={previewUrl} alt="Preview" className="max-h-full max-w-full object-contain" />
                <button 
                  onClick={handleClearFile}
                  className="absolute top-2 right-2 bg-red-500/20 text-red-400 p-1 rounded-full opacity-0 group-hover:opacity-100 transition hover:bg-red-500/40"
                >
                  <X size={16} />
                </button>
              </div>
            ) : (
              <>
                <UploadCloud size={32} className="text-gray-500 mb-2" />
                <p className="text-sm text-gray-400 font-mono">Drag & drop screenshot here</p>
                <p className="text-xs text-gray-600 mt-1">Supports JPG, PNG</p>
              </>
            )}
          </div>

          <button
            onClick={handleAnalyze}
            disabled={isScanning || (!textInput && !file)}
            className="w-full mt-6 bg-[#00f0ff]/10 border border-[#00f0ff]/30 text-[#00f0ff] hover:bg-[#00f0ff]/20 hover:border-[#00f0ff] font-mono font-bold py-3 rounded tracking-wider flex items-center justify-center gap-2 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isScanning ? (
              <>
                <div className="w-4 h-4 border-2 border-[#00f0ff] border-t-transparent rounded-full animate-spin"></div>
                ANALYZING PAYLOAD...
              </>
            ) : (
              <>
                <ScanSearch size={18} />
                INITIALIZE SCAN
              </>
            )}
          </button>
        </div>

        {/* Agent Status Matrix */}
        <AgentMatrix isScanning={isScanning} isComplete={!!results} />
      </div>

      {/* Right Column: Results Dashboard */}
      <div className="flex flex-col">
        {results ? (
          <ResultsDashboard results={results} originalImage={previewUrl} />
        ) : (
          <div className="h-full glass-panel border border-gray-800/50 rounded-lg flex flex-col items-center justify-center text-gray-600 p-12 text-center">
            <ScanSearch size={48} className="mb-4 opacity-50" />
            <h3 className="font-mono text-lg mb-2 text-gray-400">AWAITING TELEMETRY</h3>
            <p className="font-mono text-sm">Input data and initialize scan to view multi-agent analysis.</p>
          </div>
        )}
      </div>
    </div>
  );
}
