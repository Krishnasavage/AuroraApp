import React, { useState } from 'react';
import { ScriptConfig } from './types';
import { generateLuaScript } from './utils/scriptGenerator';
import TabsConfig from './components/TabsConfig';
import ScriptOutput from './components/ScriptOutput';
import ExecutorTest from './components/ExecutorTest';
import ExploitChat from './components/ExploitChat';
import FeaturesGrid from './components/FeaturesGrid';
import { 
  Sparkles, 
  Layers, 
  Terminal, 
  Zap, 
  BookOpen, 
  MessageSquare, 
  Cpu, 
  Download, 
  Compass, 
  Code
} from 'lucide-react';

export default function App() {
  const [config, setConfig] = useState<ScriptConfig>({
    autoKen: true,
    desiredTeam: 'Marines',
    selectWeapon: 'Melee',
    selectedFarmMode: 'Level',
    startFarm: false,
    autoFarmNear: false,
    acceptQuest: true,
    bringToggle: true,
    fastAttack: false,
    fastAttackMode: 'Fast Attack',
    brutalAttack: false,
    autoHaki: true,
    farmEliteHunt: false,
    stopWhenChalice: true,
    autoTushita: false,
    autoYama: false,
    completeTrials: false,
    cdkYama: false,
    cdkTushita: false,
    cdkLast: false,
    autoFactory: false,
    autoRaidCastle: false,
    useBTP: false,
    mobHeight: 30,
    bringRange: 250,
    maxBringMobs: 15,
    tweenSpeedFar: 370,
    tweenSpeedNear: 370,
    fruitSkills: {
      Z: false,
      X: false,
      C: false,
      V: false,
      F: false,
    }
  });

  const luaScript = generateLuaScript(config);

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-slate-350 flex flex-col font-sans relative">
      {/* Background radial effects */}
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />

      {/* CodeVault inspired Header */}
      <header className="h-16 border-b border-white/5 flex items-center justify-between px-4 sm:px-8 bg-[#050507] sticky top-0 z-50 transition-all select-none">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/10">
            <Terminal className="w-4 h-4 text-white" />
          </div>
          
          <div className="flex items-baseline gap-2">
            <h1 className="text-base font-bold tracking-tight text-white flex items-center gap-1 uppercase font-display">
              Aurora Hub<span className="text-indigo-450 text-xl leading-none">.</span>
            </h1>
            <span className="text-[10px] font-mono text-slate-500 bg-white/5 border border-white/10 px-2 py-0.5 rounded">v4.0.0</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-slate-400 bg-white/5 px-3 py-1.5 rounded border border-white/5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
            <span className="hidden sm:inline">Engine Live</span>
          </div>
        </div>
      </header>

      {/* Main Core Dashboard Layout */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8 z-10">
        
        {/* Banner Hero Premium */}
        <section className="relative overflow-hidden bg-[#0d0d12] border border-white/5 p-6 sm:p-8 rounded-2xl shadow-2xl">
          <div className="absolute right-0 top-0 w-80 h-80 bg-indigo-500/5 rounded-full blur-[80px] pointer-events-none" />
          <div className="relative max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-bold text-indigo-400 rounded uppercase tracking-wider font-mono">
              <Sparkles className="w-3 h-3 text-indigo-400 animate-spin" /> CONFIGURATION CANVAS
            </div>
            
            <h2 className="font-display font-bold text-xl sm:text-2xl text-white tracking-tight leading-tight">
              Kustomisasi Script Blox Fruits Aurora Hub Premium
            </h2>
            
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-sans max-w-2.5xl">
              Ubah konfigurasi auto-farming, kecepatan fast attack, aksesoris, bypass teleport, dan rotasi skill buah sesukamu. Dashboard akan langsung meregenerasi kode Lua yang stabil, optimal, dan kompatibel dengan executor favoritmu secara realtime. Serta konsultasikan optimasimu bersama asisten berbasis Gemini AI!
            </p>
          </div>
        </section>

        {/* Dashboard Tools Dual-Column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left: Input configuration controls */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 px-2 flex-wrap justify-between border-b border-white/5 pb-2">
              <div className="flex items-center gap-2">
                <Code className="w-4 h-4 text-indigo-400" />
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-white">FARMING_STATE.lua</span>
              </div>
              <span className="text-[10px] uppercase font-mono text-slate-500 tracking-wider">Config bindings</span>
            </div>
            
            <TabsConfig config={config} onChange={setConfig} />
          </div>

          {/* Right: Outputs, Copier and AI Counselor */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2 px-2 flex-wrap justify-between border-b border-white/5 pb-2">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-indigo-400" />
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-white">GENERATED_CODES.ts</span>
              </div>
              <span className="text-[10px] uppercase font-mono text-slate-500 tracking-wider">Evaluation safe</span>
            </div>

            {/* Generated Script Display & Actions */}
            <ScriptOutput luaScript={luaScript} />

            {/* Executor check panel */}
            <ExecutorTest luaScript={luaScript} />
          </div>

        </div>

        {/* Gemini Exploit Coach full-width segment */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 px-2 border-b border-white/5 pb-2">
            <MessageSquare className="w-4 h-4 text-indigo-400" />
            <h3 className="font-mono text-xs font-semibold text-white uppercase tracking-wider uppercase">GEMINI_EXPLOIT_AGENTS.md</h3>
          </div>
          <ExploitChat luaScript={luaScript} />
        </section>

        {/* Info Hub / Bento Diagnostics Grid */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 px-2 border-b border-white/5 pb-2">
            <BookOpen className="w-4 h-4 text-indigo-400" />
            <span className="font-mono text-xs font-semibold text-white uppercase tracking-wider uppercase">BLUEPRINT_REGISTRIES.json</span>
          </div>
          <FeaturesGrid />
        </section>

      </main>

      {/* Premium Footer with Status Bar Inspired Layout */}
      <footer className="h-10 bg-[#050507] border-t border-white/5 flex items-center justify-between px-4 sm:px-6 text-[10px] uppercase tracking-wider text-slate-500 mt-12 select-none">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
            <span>Remote Connected</span>
          </div>
          <div className="hidden sm:flex items-center gap-2">Sync: Stable</div>
        </div>
        <div className="flex items-center gap-6">
          <span className="hidden sm:inline">UTF-8</span>
          <span className="hidden sm:inline">Tab Size: 2</span>
          <span className="text-indigo-400 font-bold">ROBLOX LUA v5.1</span>
        </div>
      </footer>
    </div>
  );
}
