import React, { useState } from 'react';
import { Copy, Check, Download, Layers, ShieldAlert, Sparkles } from 'lucide-react';

interface ScriptOutputProps {
  luaScript: string;
}

export default function ScriptOutput({ luaScript }: ScriptOutputProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(luaScript);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([luaScript], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'AuroraHub_Custom.lua';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-[#0d0d12] border border-white/5 rounded-2xl p-6 space-y-4">
      <div className="flex items-center justify-between pb-2 border-b border-white/5 flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-indigo-400" />
          <h3 className="font-display font-semibold text-base text-white">Generated Lua Code</h3>
        </div>

        <div className="flex gap-2">
          {/* Copy Script */}
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-505 text-white rounded text-xs font-semibold select-none transition-all cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Script</span>
              </>
            )}
          </button>

          {/* Download Script */}
          <button
            onClick={handleDownload}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#050507] hover:bg-[#0a0a0c] text-slate-300 border border-white/10 rounded text-xs font-semibold select-none transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download</span>
          </button>
        </div>
      </div>

      {/* Code Container scrollable preview */}
      <div className="relative">
        <textarea
          readOnly
          value={luaScript}
          className="w-full h-[280px] bg-[#050507] border border-white/5 rounded-xl p-4 font-mono text-[11px] leading-relaxed text-slate-300 outline-none select-all overflow-y-auto overflow-x-hidden resize-none cursor-text scrollbar-thin"
        />
        <div className="absolute bottom-4 right-4 pointer-events-none opacity-20 filter grayscale font-bold font-display uppercase tracking-widest text-[#232330] text-xs">
          Aurora Build
        </div>
      </div>

      {/* Warning/Notice context */}
      <div className="flex items-start gap-2.5 p-3.5 bg-[#251810]/40 border border-amber-955/20 rounded-lg">
        <ShieldAlert className="w-4.5 h-4.5 text-amber-500 flex-shrink-0 mt-0.5" />
        <div className="text-[11px] text-slate-505 leading-relaxed font-medium font-sans">
          <span className="font-bold text-amber-400 block mb-0.5">Execution Precautions</span>
          Ensure your execution processes are completely detached before pasting custom scripts in. High-delay values are safest. We suggest executing using modern PC/Mobile tools like <span className="font-bold text-indigo-400">Wave</span> or <span className="font-bold text-indigo-400">Delta</span>.
        </div>
      </div>
    </div>
  );
}
