import React, { useState } from 'react';
import { SeaWorld } from '../types';
import { 
  Users, 
  MapPin, 
  Layers, 
  Compass, 
  Activity, 
  Flame, 
  Info,
  ChevronRight,
  Database
} from 'lucide-react';

export default function FeaturesGrid() {
  const [selectedSea, setSelectedSea] = useState<SeaWorld>('World 3');
  const [isSimulatingMobs, setIsSimulatingMobs] = useState(false);

  // Sea Data sourced from the script
  const seaData = {
    'World 1': {
      bosses: [
        "The Gorilla King", "Bobby", "The Saw", "Yeti", "Vice Admiral", 
        "Saber Expert", "Warden", "Chief Warden", "Swan", "Magma Admiral", 
        "Fishman Lord", "Wysper", "Thunder God", "Cyborg", "Ice Admiral", "Greybeard"
      ],
      materials: ["Leather + Scrap Metal", "Angel Wings", "Magma Ore", "Fish Tail"],
      quests: ["BanditQuest1", "JungleQuest", "BuggyQuest1", "DesertQuest", "SnowQuest", "MarineQuest2", "SkyQuest", "PrisonerQuest", "ColosseumQuest", "MagmaQuest", "FishmanQuest", "SkyExp1Quest", "FountainQuest"]
    },
    'World 2': {
      bosses: [
        "Diamond", "Jeremy", "Fajita", "Don Swan", "Smoke Admiral", 
        "Awakened Ice Admiral", "Tide Keeper", "Darkbeard", "Cursed Captain", "Order"
      ],
      materials: ["Leather + Scrap Metal", "Radioactive Material", "Ectoplasm", "Mystic Droplet", "Magma Ore", "Vampire Fang"],
      quests: ["Area1Quest", "Area2Quest", "MarineQuest3", "ZombieQuest", "SnowMountainQuest", "IceSideQuest", "FireSideQuest", "ShipQuest1", "ShipQuest2", "FrostQuest", "ForgottenQuest"]
    },
    'World 3': {
      bosses: ["Stone", "Hydra Leader", "Kilo Admiral", "Captain Elephant", "Beautiful Pirate", "Cake Queen", "Longma", "Soul Reaper"],
      materials: ["Scrap Metal", "Demonic Wisp", "Conjured Cocoa", "Dragon Scale", "Gunpowder", "Fish Tail", "Mini Tusk"],
      quests: ["PiratePortQuest", "DragonCrewQuest", "VenomCrewQuest", "MarineTreeIsland", "DeepForestIsland3", "DeepForestIsland", "DeepForestIsland2", "HauntedQuest1", "HauntedQuest2", "NutsIslandQuest", "IceCreamIslandQuest", "CakeQuest1", "CakeQuest2", "ChocQuest1", "ChocQuest2", "CandyQuest1", "TikiQuest1", "TikiQuest2", "TikiQuest3", "SubmergedQuest1", "SubmergedQuest2", "SubmergedQuest3"]
    }
  };

  return (
    <div className="space-y-6">
      {/* Bento Grid Row 1: Interactive SVG Simulation & Mechanics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* MOB Bringer Simulator Card */}
        <div className="bg-[#0d0d12] border border-white/5 rounded-2xl p-6 flex flex-col justify-between">
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-indigo-400 uppercase tracking-widest block font-sans">System Diagnostics</span>
            <h3 className="font-display font-semibold text-lg text-white">Aggro Clump & Pack Magnetizer</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              When executing, our CFrame lerping loops instantly coordinate and teleport all active room mobs directly onto individual target stack points. Click below to simulate state vector clumping.
            </p>
          </div>

          {/* SVG Canvas Board */}
          <div className="relative my-4 border border-white/5 bg-[#050507] rounded-xl h-[170px] overflow-hidden flex items-center justify-center">
            {/* Grid bg */}
            <div className="absolute inset-0 bg-[radial-gradient(#252530_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
            
            {/* Center target indicator (Player) */}
            <div className="absolute w-8 h-8 rounded-full bg-indigo-500/10 border border-indigo-500 flex items-center justify-center animate-pulse flex-shrink-0 z-10">
              <div className="w-2.5 h-2.5 rounded-full bg-indigo-400" />
            </div>

            {/* Mobs layout */}
            <div className="absolute inset-0 pointer-events-none">
              {/* Mob 1 */}
              <div 
                className="absolute w-2 h-2 rounded-full bg-rose-500 transition-all duration-1000 ease-out"
                style={{
                  top: isSimulatingMobs ? '51%' : '15%',
                  left: isSimulatingMobs ? '52%' : '80%',
                  opacity: isSimulatingMobs ? 0.9 : 0.65
                }}
              />
              {/* Mob 2 */}
              <div 
                className="absolute w-2 h-2 rounded-full bg-rose-500 transition-all duration-1000 ease-out"
                style={{
                  top: isSimulatingMobs ? '49%' : '75%',
                  left: isSimulatingMobs ? '48%' : '20%',
                  opacity: isSimulatingMobs ? 0.9 : 0.65
                }}
              />
              {/* Mob 3 */}
              <div 
                className="absolute w-2 h-2 rounded-full bg-rose-500 transition-all duration-1000 ease-out"
                style={{
                  top: isSimulatingMobs ? '50%' : '80%',
                  left: isSimulatingMobs ? '51%' : '65%',
                  opacity: isSimulatingMobs ? 0.9 : 0.65
                }}
              />
              {/* Mob 4 */}
              <div 
                className="absolute w-2 h-2 rounded-full bg-rose-500 transition-all duration-1000 ease-out"
                style={{
                  top: isSimulatingMobs ? '52%' : '25%',
                  left: isSimulatingMobs ? '49%' : '35%',
                  opacity: isSimulatingMobs ? 0.9 : 0.65
                }}
              />
            </div>

            {!isSimulatingMobs ? (
              <div className="absolute top-2 left-3 bg-[#050507]/90 border border-white/5 text-[10px] text-rose-400 font-bold px-2 py-0.5 rounded-full font-mono">
                Mobs Scattered
              </div>
            ) : (
              <div className="absolute top-2 left-3 bg-indigo-950/80 border border-indigo-700/60 text-[10px] text-indigo-400 font-bold px-2 py-0.5 rounded-full font-mono animate-pulse">
                Magnet Clump Enabled
              </div>
            )}
          </div>

          <button
            onClick={() => setIsSimulatingMobs(!isSimulatingMobs)}
            className="w-full py-2.5 px-4 bg-indigo-600/10 border border-indigo-505/30 hover:bg-indigo-600/20 text-indigo-300 text-xs font-bold rounded-lg transition-all select-none cursor-pointer"
          >
            {isSimulatingMobs ? 'Reset Mobs Position' : 'Simulate Bring Loot Clumping'}
          </button>
        </div>

        {/* API Internals Explainer Card */}
        <div className="bg-[#0d0d12] border border-white/5 rounded-2xl p-6 flex flex-col justify-between">
          <div className="space-y-3">
            <span className="text-[11px] font-bold text-rose-400 uppercase tracking-widest block flex items-center gap-1 font-mono">
              <Activity className="w-3.5 h-3.5" /> Hook Mechanics
            </span>
            <h3 className="font-display font-semibold text-lg text-white">Metatable Namecall Bypass</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              When executing fast attack routines, games can detect high network firing rates. Our script secures itself by getting the 2D metatable via <span className="font-mono text-emerald-450 bg-[#050507] py-0.5 px-1.5 border border-white/5 rounded">getrawmetatable</span>, altering the <span className="font-mono text-emerald-400">__namecall</span> hook, and intercepting outgoing <span className="font-mono text-purple-400">FireServer</span> calls.
            </p>
          </div>

          <div className="mt-4 p-4 bg-[#0a0a0c] border border-white/5 rounded-xl space-y-1">
            <div className="flex justify-between items-center text-[10px] uppercase font-mono tracking-wider font-semibold text-slate-500">
              <span>Dynamic Intercepter</span>
              <span className="text-emerald-440">Active Safe State</span>
            </div>
            <div className="font-mono text-[10px] text-slate-500 pt-1 leading-normal">
              e.g. if event == <span className="text-amber-400">"RemoteEvent"</span> and arg[2] != true then intercept position mouse coordinates.
            </div>
          </div>
        </div>

      </div>

      {/* Sea Database Explorer Card */}
      <div className="bg-[#0d0d12] border border-white/5 rounded-2xl p-6 space-y-6">
        <div className="flex items-center justify-between pb-2 border-b border-white/5 flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-indigo-400" />
            <h3 className="font-display font-semibold text-sm sm:text-base text-white">Blox Fruits Sea Registry Database</h3>
          </div>

          {/* Sea Toggle buttons */}
          <div className="flex bg-[#050507] border border-white/10 rounded-lg p-1">
            {(['World 1', 'World 2', 'World 3'] as const).map((sea) => (
              <button
                key={sea}
                onClick={() => setSelectedSea(sea)}
                className={`px-3 py-1.5 text-xs font-semibold rounded transition-all cursor-pointer ${
                  selectedSea === sea
                    ? 'bg-indigo-650 text-white font-bold'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                {sea}
              </button>
            ))}
          </div>
        </div>

        {/* Database Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
          {/* Supported Area Bosses list */}
          <div className="space-y-3">
            <span className="text-xs font-semibold text-rose-350 block uppercase tracking-wider">
              Auto-Target Bosses ({seaData[selectedSea].bosses.length})
            </span>
            <div className="bg-[#050507] border border-white/5 rounded-xl max-h-[140px] overflow-y-auto p-3 pr-1 divide-y divide-white/5 scrollbar-thin">
              {seaData[selectedSea].bosses.map((boss) => (
                <div key={boss} className="py-2 text-xs text-slate-300 font-medium font-sans flex items-center justify-between">
                  <span>{boss}</span>
                  <span className="text-[9px] font-semibold bg-[#2a0e10]/80 border border-red-500/10 text-red-400 px-2.5 py-0.5 rounded capitalize">Boss</span>
                </div>
              ))}
            </div>
          </div>

          {/* Supported Area Materials list */}
          <div className="space-y-3">
            <span className="text-xs font-semibold text-indigo-400 block uppercase tracking-wider font-mono">
              Drop Material Farming ({seaData[selectedSea].materials.length})
            </span>
            <div className="bg-[#050507] border border-white/5 rounded-xl max-h-[140px] overflow-y-auto p-3 pr-1 divide-y divide-white/5 scrollbar-thin">
              {seaData[selectedSea].materials.map((m) => (
                <div key={m} className="py-2 text-xs text-slate-300 font-medium font-sans flex items-center justify-between">
                  <span>{m}</span>
                  <span className="text-[9px] font-bold bg-[#0d1527] border border-white/5 text-indigo-400 px-2.5 py-0.5 rounded animate-pulse">Material</span>
                </div>
              ))}
            </div>
          </div>

          {/* Active Custom Quests list */}
          <div className="space-y-3 md:col-span-2 lg:col-span-1">
            <span className="text-xs font-semibold text-emerald-450 block uppercase tracking-wider">
              Automatic Quest Engine ({seaData[selectedSea].quests.length})
            </span>
            <div className="bg-[#050507] border border-white/5 rounded-xl max-h-[140px] overflow-y-auto p-3 pr-1 divide-y divide-white/5 scrollbar-thin">
              {seaData[selectedSea].quests.map((q) => (
                <div key={q} className="py-2 text-xs text-slate-350 font-semibold font-mono flex items-center justify-between font-sans">
                  <span>{q}</span>
                  <span className="text-[9px] font-semibold text-emerald-400 bg-[#0c1c14] px-2.5 py-0.5 rounded border border-white/5">Quest</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Help context */}
        <div className="p-4 bg-[#0a0a0c] border border-white/5 rounded-lg flex items-start gap-2 text-[11px] text-slate-505 leading-relaxed font-sans">
          <Info className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
          <span>
            The database records are dynamically compiled from real Blox Fruits game files. The autotargeting quests coordinate and initialize directly depending on player Level indicators at run-time.
          </span>
        </div>
      </div>
    </div>
  );
}
