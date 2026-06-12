import React, { useState, useEffect } from 'react';
import { EXECUTORS, testExecutorCompatibility } from '../utils/executorDb';
import { Cpu, CheckCircle2, AlertTriangle, XCircle, Info, HelpCircle } from 'lucide-react';

interface ExecutorTestProps {
  luaScript: string;
}

export default function ExecutorTest({ luaScript }: ExecutorTestProps) {
  const [selectedExecutorName, setSelectedExecutorName] = useState<string>(EXECUTORS[0].name);
  const [testResult, setTestResult] = useState<ReturnType<typeof testExecutorCompatibility> | null>(null);

  const currentExecutor = EXECUTORS.find(e => e.name === selectedExecutorName) || EXECUTORS[0];

  useEffect(() => {
    const result = testExecutorCompatibility(luaScript, currentExecutor);
    setTestResult(result);
  }, [luaScript, selectedExecutorName]);

  if (!testResult) return null;

  return (
    <div className="bg-[#0d0d12] border border-white/5 rounded-2xl p-6 space-y-6">
      <div className="flex items-center gap-2 pb-2 border-b border-white/5">
        <Cpu className="w-5 h-5 text-indigo-400" />
        <h3 className="font-display font-semibold text-base text-white">Executor Compatibility Suite</h3>
      </div>

      <p className="text-xs text-slate-500 leading-relaxed">
        Our script employs deep metatables (<span className="text-emerald-400 font-mono">__namecall</span> hooks), filesystem writers, and core simulation radius patches. Select your current software to evaluate support.
      </p>

      {/* Selector & Platform grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Selector */}
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-505 block">Select Your Executor</label>
          <select
            value={selectedExecutorName}
            onChange={(e) => setSelectedExecutorName(e.target.value)}
            className="w-full bg-[#0a0a0c] border border-white/10 rounded-lg px-4 py-3 text-sm text-slate-205 outline-none focus:border-indigo-500 transition-all font-medium"
          >
            {EXECUTORS.map((e) => (
              <option key={e.name} value={e.name}>
                {e.name} ({e.platform}) - UNC Rating {e.rating}%
              </option>
            ))}
          </select>
        </div>

        {/* Executor Profiles stats Card */}
        <div className="bg-[#0a0a0c] border border-white/5 p-4 rounded-xl flex flex-col justify-center">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-500 uppercase font-semibold">Target Platform</span>
            <span className="text-slate-350 font-bold bg-[#14141e] px-2.5 py-1 rounded border border-white/5">{currentExecutor.platform} Support</span>
          </div>
          <div className="flex justify-between items-center text-xs mt-3">
            <span className="text-slate-500 uppercase font-semibold">UNC Stability Class</span>
            <span className={`font-bold px-2.5 py-1 rounded ${
              currentExecutor.status === 'Full Support' 
                ? 'bg-emerald-950/20 text-emerald-400 border border-emerald-900/30' 
                : 'bg-amber-950/20 text-amber-400 border border-amber-900/30'
            }`}>
              {currentExecutor.status}
            </span>
          </div>
        </div>
      </div>

      {/* Outcome rating progress bar */}
      <div className="bg-[#0a0a0c] border border-white/5 p-5 rounded-xl space-y-4">
        <div className="flex justify-between items-end">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-slate-500 uppercase">Calculated Executor Readiness Rating</span>
            <span className="text-xl font-display font-bold text-white block">
              {testResult.score}% Compatibility
            </span>
          </div>
          
          <div className="flex items-center gap-1.5 px-3 py-1 bg-[#050507] rounded border border-white/5">
            {testResult.score >= 85 ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            ) : testResult.score >= 60 ? (
              <AlertTriangle className="w-4 h-4 text-amber-400" />
            ) : (
              <XCircle className="w-4 h-4 text-rose-500" />
            )}
            <span className={`text-[10px] font-bold tracking-wide uppercase ${
              testResult.score >= 85 ? 'text-emerald-400' : testResult.score >= 60 ? 'text-amber-400' : 'text-rose-500'
            }`}>
              {testResult.score >= 85 ? 'Optimized' : testResult.score >= 60 ? 'Unstable' : 'Deficient'}
            </span>
          </div>
        </div>

        {/* Bar */}
        <div className="w-full bg-[#050507] h-3 rounded overflow-hidden">
          <div 
            className={`h-full transition-all duration-500 ${
              testResult.score >= 85 
                ? 'bg-gradient-to-r from-teal-500 to-emerald-400' 
                : testResult.score >= 60 
                  ? 'bg-gradient-to-r from-amber-500 to-amber-350' 
                  : 'bg-gradient-to-r from-red-650 to-rose-450'
            }`}
            style={{ width: `${testResult.score}%` }}
          />
        </div>

        {/* Explaining verdict */}
        <div className={`p-4 rounded border text-xs leading-relaxed ${
          testResult.score >= 85 
            ? 'bg-[#0f241a]/40 border-emerald-950/40 text-emerald-450' 
            : 'bg-[#291e13]/40 border-amber-950/40 text-amber-450'
        }`}>
          {testResult.verdict}
        </div>
      </div>

      {/* Highlight of Missing APIs */}
      {testResult.unsupportedFeatures.length > 0 ? (
        <div className="space-y-2.5">
          <span className="text-[11px] font-bold uppercase text-rose-400 block tracking-wider flex items-center gap-1.5">
            <XCircle className="w-3.5 h-3.5 text-rose-400" />
            Missing APIs required by the script:
          </span>
          <div className="flex flex-wrap gap-2">
            {testResult.unsupportedFeatures.map((api) => (
              <span key={api} className="px-2.5 py-1 bg-rose-950/10 text-rose-300 border border-white/5 rounded font-mono text-[10px]">
                {api}()
              </span>
            ))}
          </div>
          <p className="text-[10px] text-slate-500 leading-normal font-sans">
            *Running without these APIs may throw exceptions inside the executor console, e.g. <span className="font-mono text-rose-450 text-[10px]">attempt to call global 'hookfunction' (a nil value)</span>. Toggle off advanced BTP or Fast Attack if you get crashes.
          </p>
        </div>
      ) : (
        <div className="flex items-center gap-2 p-3 bg-emerald-950/10 border border-emerald-900/25 rounded">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          <span className="text-xs text-emerald-400 font-medium font-sans">
            All Lua calls verified! Your executor fully supports metatable hooking and dynamic rendering edits.
          </span>
        </div>
      )}

      {/* Note Profiles detail */}
      <div className="p-4 bg-[#0a0a0c] border border-white/5 rounded space-y-1">
        <span className="text-xs font-bold text-slate-200 block flex items-center gap-1.5 font-sans">
          <Info className="w-3.5 h-3.5 text-indigo-400" />
          Executor Information Profile
        </span>
        <span className="text-xs text-slate-500 block leading-relaxed font-sans">{currentExecutor.notes}</span>
      </div>
    </div>
  );
}
