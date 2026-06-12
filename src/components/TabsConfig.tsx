import React, { useState } from 'react';
import { ScriptConfig } from '../types';
import { 
  Flame, 
  Shield, 
  Activity, 
  MapPin, 
  Cpu, 
  ChevronRight, 
  Settings, 
  Crosshair,
  User,
  Sword,
  Compass
} from 'lucide-react';

interface TabsConfigProps {
  config: ScriptConfig;
  onChange: (newConfig: ScriptConfig) => void;
}

type TabType = 'farming' | 'combat' | 'swords' | 'advanced';

export default function TabsConfig({ config, onChange }: TabsConfigProps) {
  const [activeTab, setActiveTab] = useState<TabType>('farming');

  const updateField = (key: keyof ScriptConfig, value: any) => {
    onChange({ ...config, [key]: value });
  };

  const updateFruitSkill = (key: keyof ScriptConfig['fruitSkills'], value: boolean) => {
    onChange({
      ...config,
      fruitSkills: {
        ...config.fruitSkills,
        [key]: value
      }
    });
  };

  const tabs = [
    { id: 'farming', label: 'Main Farming', icon: Compass, color: 'text-indigo-400' },
    { id: 'combat', label: 'Fast Attack & Skills', icon: Flame, color: 'text-rose-400' },
    { id: 'swords', label: 'Swords & Quests', icon: Sword, color: 'text-amber-400' },
    { id: 'advanced', label: 'Advanced & Speeds', icon: Settings, color: 'text-emerald-400' },
  ] as const;

  return (
    <div className="bg-[#0d0d12] border border-white/5 rounded-xl overflow-hidden shadow-2xl">
      {/* Tab select bar */}
      <div className="flex border-b border-white/5 bg-[#050507]">
        {tabs.map((t) => {
          const Icon = t.icon;
          const isActive = activeTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`flex-1 py-4 px-2 text-xs sm:text-sm font-medium flex flex-col sm:flex-row items-center justify-center gap-2 border-b-2 transition-all cursor-pointer ${
                isActive 
                  ? 'border-indigo-500 text-white bg-white/5' 
                  : 'border-transparent text-slate-500 hover:text-slate-350 hover:bg-white/5'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? t.color : 'text-slate-550'}`} />
              <span className="hidden sm:inline">{t.label}</span>
            </button>
          );
        })}
      </div>

      <div className="p-6 space-y-6">
        {/* TAB 1: MAIN FARMING */}
        {activeTab === 'farming' && (
          <div className="space-y-6">
            <div className="flex items-center gap-2 pb-2 border-b border-white/5">
              <Compass className="w-5 h-5 text-indigo-400" />
              <h3 className="font-display font-semibold text-base text-white">Farming & Targeting</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Select Farm Mode */}
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 block">Select Farm Mode</label>
                <select
                  value={config.selectedFarmMode}
                  onChange={(e) => updateField('selectedFarmMode', e.target.value)}
                  className="w-full bg-[#0a0a0c] border border-white/10 rounded-lg px-4 py-3 text-sm text-slate-200 outline-none focus:border-indigo-500 transition-all font-medium"
                >
                  <option value="Level">Level-Up Farm (Automatic Quests)</option>
                  <option value="Bone">Spooky Bones Farm (Haunted Castle)</option>
                  <option value="Cake Prince">Cake Prince / Dough King Summoner</option>
                  <option value="Tyrant Of The Skies">Tyrant of the Skies (Tiki Outpost Boss)</option>
                </select>
              </div>

              {/* Select Weapon Type */}
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 block">Farming Weapon</label>
                <select
                  value={config.selectWeapon}
                  onChange={(e) => updateField('selectWeapon', e.target.value)}
                  className="w-full bg-[#0a0a0c] border border-white/10 rounded-lg px-4 py-3 text-sm text-slate-200 outline-none focus:border-indigo-500 transition-all font-medium"
                >
                  <option value="Melee">Melee (Fighting Styles)</option>
                  <option value="Blox Fruit">Blox Fruit (Fruit Powers)</option>
                  <option value="Sword">Sword (Blades)</option>
                  <option value="Gun">Gun (Ranged)</option>
                </select>
              </div>
            </div>

            {/* Farm Toggles Row */}
            <div className="space-y-4">
              {/* Start Farm Toggle */}
              <div className="flex items-center justify-between p-4 bg-[#0a0a0c] border border-white/5 rounded-xl hover:border-white/10 transition-all">
                <div className="space-y-1">
                  <span className="text-sm font-semibold text-white block">Start Auto Farm Loop</span>
                  <span className="text-xs text-slate-500 block max-w-sm">
                    Activate the main loop that takes quests, teleports to mobs, and executes them instantly.
                  </span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={config.startFarm}
                    onChange={(e) => {
                      onChange({
                        ...config,
                        startFarm: e.target.checked,
                        autoFarmNear: e.target.checked ? false : config.autoFarmNear
                      });
                    }}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-white/10 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-500"></div>
                </label>
              </div>

              {/* Farm Nearest Mobs Toggle */}
              <div className="flex items-center justify-between p-4 bg-[#0a0a0c] border border-white/5 rounded-xl hover:border-white/10 transition-all">
                <div className="space-y-1">
                  <span className="text-sm font-semibold text-white block">Farm Nearest Mobs Only</span>
                  <span className="text-xs text-slate-500 block max-w-sm">
                    Disables automatic quest taking. Attacks and magnetizes whatever is physically closest to context.
                  </span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={config.autoFarmNear}
                    onChange={(e) => {
                      onChange({
                        ...config,
                        autoFarmNear: e.target.checked,
                        startFarm: e.target.checked ? false : config.startFarm
                      });
                    }}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-white/10 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-500"></div>
                </label>
              </div>

              {/* Quest Taking, Haki & Mob Bring */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => updateField('acceptQuest', !config.acceptQuest)}
                  className={`flex items-center gap-3 p-3 rounded-lg border transition-all text-left cursor-pointer ${
                    config.acceptQuest 
                      ? 'bg-white/5 border-white/10 text-indigo-400' 
                      : 'bg-[#0a0a0c] border-white/5 text-slate-500 hover:text-slate-300'
                  }`}
                >
                  <div className={`w-2 h-2 rounded-full ${config.acceptQuest ? 'bg-indigo-400 animate-pulse' : 'bg-slate-700'}`}></div>
                  <div className="text-xs">
                    <span className="font-semibold block">Auto Accept Quests</span>
                    <span className="text-[10px] text-slate-500">{config.acceptQuest ? 'On' : 'Off'}</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => updateField('bringToggle', !config.bringToggle)}
                  className={`flex items-center gap-3 p-3 rounded-lg border transition-all text-left cursor-pointer ${
                    config.bringToggle 
                      ? 'bg-white/5 border-white/10 text-indigo-400' 
                      : 'bg-[#0a0a0c] border-white/5 text-slate-500 hover:text-slate-300'
                  }`}
                >
                  <div className={`w-2 h-2 rounded-full ${config.bringToggle ? 'bg-indigo-400 animate-pulse' : 'bg-slate-700'}`}></div>
                  <div className="text-xs">
                    <span className="font-semibold block">Bring/Clump Mobs</span>
                    <span className="text-[10px] text-slate-500">{config.bringToggle ? 'Active Magnet' : 'Standard'}</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => updateField('autoHaki', !config.autoHaki)}
                  className={`flex items-center gap-3 p-3 rounded-lg border transition-all text-left cursor-pointer ${
                    config.autoHaki 
                      ? 'bg-white/5 border-white/10 text-indigo-400' 
                      : 'bg-[#0a0a0c] border-white/5 text-slate-500 hover:text-slate-300'
                  }`}
                >
                  <div className={`w-2 h-2 rounded-full ${config.autoHaki ? 'bg-indigo-400 animate-pulse' : 'bg-slate-700'}`}></div>
                  <div className="text-xs">
                    <span className="font-semibold block">Auto Activate Haki</span>
                    <span className="text-[10px] text-slate-500">{config.autoHaki ? 'Enabled Buso' : 'Manual'}</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Team Selection */}
            <div className="bg-[#0a0a0c] border border-white/5 p-4 rounded-xl space-y-3">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 block flex items-center justify-between">
                <span>Preferred Join Team</span>
                <span className="text-[10px] lowercase text-indigo-400 font-mono">SetTeam network invoke</span>
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => updateField('desiredTeam', 'Marines')}
                  className={`py-3 px-4 rounded-xl border text-sm font-semibold transition-all cursor-pointer ${
                    config.desiredTeam === 'Marines'
                      ? 'bg-indigo-500/10 text-indigo-300 border-indigo-500/30'
                      : 'bg-[#050507] text-slate-500 border-white/5 hover:border-white/10'
                  }`}
                >
                  ⚓ Marines
                </button>
                <button
                  type="button"
                  onClick={() => updateField('desiredTeam', 'Pirates')}
                  className={`py-3 px-4 rounded-xl border text-sm font-semibold transition-all cursor-pointer ${
                    config.desiredTeam === 'Pirates'
                      ? 'bg-rose-500/10 text-rose-300 border-rose-500/30'
                      : 'bg-[#050507] text-slate-500 border-white/5 hover:border-white/10'
                  }`}
                >
                  ☠️ Pirates
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: COMBAT & FAST ATTACK */}
        {activeTab === 'combat' && (
          <div className="space-y-6">
            <div className="flex items-center gap-2 pb-2 border-b border-white/5">
              <Flame className="w-5 h-5 text-rose-400" />
              <h3 className="font-display font-semibold text-base text-white">Combat Engine & Skill Rotations</h3>
            </div>

            {/* Speeds & Spiders */}
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Attack Speed Selector */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 block">Attack Speed Mode</label>
                  <select
                    value={config.fastAttackMode}
                    onChange={(e) => updateField('fastAttackMode', e.target.value)}
                    className="w-full bg-[#0a0a0c] border border-white/10 rounded-lg px-4 py-3 text-sm text-slate-200 outline-none focus:border-indigo-500 transition-all font-medium"
                  >
                    <option value="Normal Attack">Normal (0.25s Delay - Anti Cheat Friendly)</option>
                    <option value="Fast Attack">Fast (0.15s Delay - Fast Farming)</option>
                    <option value="Super Attack">Super (0.05s Delay - Elite & Trial Speed)</option>
                    <option value="Aurora Attack">Aurora (0.10s Delay - Balanced Optimization)</option>
                    <option value="Super Rora Attack">Super Rora (0.01s Delay - High Risk / High Speed)</option>
                  </select>
                </div>

                <div className="p-4 bg-[#0a0a0c] border border-white/5 rounded-xl flex items-center justify-between">
                  <div className="space-y-1 pr-4">
                    <span className="text-sm font-semibold text-white block">Fast Attack (Active Engine)</span>
                    <span className="text-xs text-slate-500 block">Registers hits dynamically inside workspace folder.</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={config.fastAttack}
                      onChange={(e) => updateField('fastAttack', e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-white/10 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-500"></div>
                  </label>
                </div>
              </div>

              {/* Brutal Frame Attack Toggle */}
              <div className="p-4 bg-[#1a0f12] border border-red-500/10 rounded-xl flex items-center justify-between">
                <div className="space-y-1 pr-4">
                  <span className="text-sm font-semibold text-red-300 block flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-rose-450 animate-spin" />
                    Brutal Fast Attack 2 (RunService Double Hit)
                  </span>
                  <span className="text-xs text-slate-500 block max-w-lg">
                    Spans double hits per frames on Heartbeat & Stepped signals. Highly recommended for PVP trials. Will cause high performance load.
                  </span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={config.brutalAttack}
                    onChange={(e) => updateField('brutalAttack', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-white/10 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-500"></div>
                </label>
              </div>
            </div>

            {/* Observation Ken Haki */}
            <div className="p-4 bg-[#0a0a0c] border border-white/5 rounded-xl flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-sm font-semibold text-white block">Auto Ken (Observation Haki)</span>
                <span className="text-xs text-slate-500 block max-w-md">
                  Automatically reactivates Ken defense if disabled or shattered. Essential for high level bosses.
                </span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={config.autoKen}
                  onChange={(e) => updateField('autoKen', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-white/10 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-500"></div>
              </label>
            </div>

            {/* Blox Fruit Master Mastery Skills Configuration */}
            <div className="bg-[#0a0a0c] border border-white/5 p-5 rounded-xl space-y-4">
              <div className="flex justify-between items-center">
                <div className="space-y-1">
                  <span className="text-sm font-semibold text-white block">Fruit Skills Rotation</span>
                  <span className="text-xs text-slate-500 block">Select the keys to invoke for mastery level-up.</span>
                </div>
                <span className="px-3 py-1 text-[10px] font-semibold bg-rose-500/10 text-rose-300 border border-rose-500/20 rounded uppercase tracking-wider font-mono">
                  Blox Fruit Mode
                </span>
              </div>

              <div className="grid grid-cols-5 gap-2 pt-2">
                {(['Z', 'X', 'C', 'V', 'F'] as const).map((key) => {
                  const isChecked = config.fruitSkills[key];
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => updateFruitSkill(key, !isChecked)}
                      className={`py-3 px-1 border rounded text-center font-display font-medium text-sm tracking-wide transition-all cursor-pointer ${
                        isChecked
                          ? 'bg-rose-500/15 text-rose-300 border-rose-500/30 font-bold'
                          : 'bg-[#050507] text-slate-500 border-white/5 hover:border-white/10 hover:text-slate-300'
                      }`}
                    >
                      {key}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: SWORDS & QUESTS */}
        {activeTab === 'swords' && (
          <div className="space-y-6">
            <div className="flex items-center gap-2 pb-2 border-b border-white/5">
              <Sword className="w-5 h-5 text-amber-400" />
              <h3 className="font-display font-semibold text-base text-white">Elite Quests & Legendary Swords</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Elite Farm Option */}
              <div className="p-4 bg-[#1a150e] border border-amber-500/10 rounded-xl space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold text-amber-300 block">Auto Elite Hunt</span>
                  <label className="relative inline-flex items-center cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={config.farmEliteHunt}
                      onChange={(e) => updateField('farmEliteHunt', e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-white/10 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500"></div>
                  </label>
                </div>
                <span className="text-xs text-slate-500 block leading-relaxed">
                  Picks up Diablo, Deandre, and Urban quests natively, tracking world coordinates, teleporting, and taking their gear.
                </span>

                {/* Stop on Chalice */}
                <div className="pt-2 border-t border-amber-500/10 flex justify-between items-center">
                  <span className="text-xs font-semibold text-slate-400 block">Stop on God/Sweet Chalice</span>
                  <label className="relative inline-flex items-center cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={config.stopWhenChalice}
                      onChange={(e) => updateField('stopWhenChalice', e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-white/10 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-neutral-500"></div>
                  </label>
                </div>
              </div>

              {/* Trials & PvP */}
              <div className="p-4 bg-[#0e1612] border border-emerald-500/10 rounded-xl space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold text-emerald-300 block">Auto Trials & Kill PvP</span>
                  <label className="relative inline-flex items-center cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={config.completeTrials}
                      onChange={(e) => updateField('completeTrials', e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-white/10 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
                  </label>
                </div>
                <span className="text-xs text-slate-500 block leading-relaxed">
                  Checks your current race, activates custom escape codes (such as Mink ceiling bypass, Fishman Sea Beast safe zones) and executes players at the trial end.
                </span>
              </div>
            </div>

            {/* Swords Section: Yama and Tushita */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-[#0a0a0c] border border-white/5 rounded-xl flex items-center justify-between">
                <div className="space-y-1">
                  <span className="text-sm font-semibold text-white block">Auto Obtain Tushita</span>
                  <span className="text-xs text-slate-500 block">Handles Holy Torch sequences.</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={config.autoTushita}
                    onChange={(e) => updateField('autoTushita', e.target.checked)}
                    className="sr-only peer"
                    />
                  <div className="w-11 h-6 bg-white/10 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-500"></div>
                </label>
              </div>

              <div className="p-4 bg-[#0a0a0c] border border-white/5 rounded-xl flex items-center justify-between">
                <div className="space-y-1">
                  <span className="text-sm font-semibold text-white block">Auto Obtain Yama</span>
                  <span className="text-xs text-slate-500 block">Drains waterfall sealed room ghost.</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={config.autoYama}
                    onChange={(e) => updateField('autoYama', e.target.checked)}
                    className="sr-only peer"
                    />
                  <div className="w-11 h-6 bg-white/10 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-500"></div>
                </label>
              </div>
            </div>

            {/* CDK Quests Row */}
            <div className="bg-[#0a0a0c] border border-white/5 p-5 rounded-xl space-y-4">
              <span className="text-sm font-semibold text-white block">Cursed Dual Katana (CDK) Master Suite</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => updateField('cdkYama', !config.cdkYama)}
                  className={`py-3 px-4 border rounded text-center font-semibold text-xs transition-all cursor-pointer ${
                    config.cdkYama
                      ? 'bg-amber-500/10 text-amber-300 border-amber-500/30 font-bold'
                      : 'bg-[#050507] text-slate-500 border-white/5 hover:border-white/10 hover:text-slate-300'
                  }`}
                >
                  Yama Quest (CDK)
                </button>
                
                <button
                  type="button"
                  onClick={() => updateField('cdkTushita', !config.cdkTushita)}
                  className={`py-3 px-4 border rounded text-center font-semibold text-xs transition-all cursor-pointer ${
                    config.cdkTushita
                      ? 'bg-purple-500/10 text-purple-300 border-purple-500/30 font-bold'
                      : 'bg-[#050507] text-slate-500 border-white/5 hover:border-white/10 hover:text-slate-300'
                  }`}
                >
                  Tushita Quest (CDK)
                </button>

                <button
                  type="button"
                  onClick={() => updateField('cdkLast', !config.cdkLast)}
                  className={`py-3 px-4 border rounded text-center font-semibold text-xs transition-all cursor-pointer ${
                    config.cdkLast
                      ? 'bg-rose-500/10 text-rose-300 border-rose-500/30 font-bold'
                      : 'bg-[#050507] text-slate-500 border-white/5 hover:border-white/10 hover:text-slate-300'
                  }`}
                >
                  Forge CDK Boss
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: ADVANCED SETTINGS */}
        {activeTab === 'advanced' && (
          <div className="space-y-6">
            <div className="flex items-center gap-2 pb-2 border-b border-white/5">
              <Settings className="w-5 h-5 text-emerald-400" />
              <h3 className="font-display font-semibold text-base text-white">Dynamic Tweens & Multi-Bypass</h3>
            </div>

            {/* Custom Height, Mobs limits sliders */}
            <div className="space-y-6">
              {/* Slider Group */}
              <div className="space-y-4">
                {/* Mob height */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-505">
                    <span className="flex items-center gap-1">Mob farming Height Offset</span>
                    <span className="font-mono text-indigo-400 lowercase">{config.mobHeight} studs</span>
                  </div>
                  <input
                    type="range"
                    min="15"
                    max="60"
                    step="5"
                    value={config.mobHeight}
                    onChange={(e) => updateField('mobHeight', parseInt(e.target.value))}
                    className="w-full accent-indigo-500 bg-[#0a0a0c] border border-white/5 rounded-lg cursor-pointer h-2 outline-none"
                  />
                  <span className="text-[10px] text-slate-500 block leading-tight">
                    Altitude above target. Increases safety against heavy melee swing hits. Default is 30.
                  </span>
                </div>

                {/* Bring range */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-550">
                    <span className="flex items-center gap-1">Bring/Aggro Magnet Range</span>
                    <span className="font-mono text-indigo-400 lowercase">{config.bringRange} studs</span>
                  </div>
                  <input
                    type="range"
                    min="100"
                    max="400"
                    step="25"
                    value={config.bringRange}
                    onChange={(e) => updateField('bringRange', parseInt(e.target.value))}
                    className="w-full accent-indigo-500 bg-[#0a0a0c] border border-white/5 rounded-lg cursor-pointer h-2 outline-none"
                  />
                  <span className="text-[10px] text-slate-500 block leading-tight">
                    Clumping radius. Higher ranges clump more mobs but can produce high networking overhead.
                  </span>
                </div>

                {/* Max Mobs to Clump */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-550">
                    <span className="flex items-center gap-1">Clump Limit Per Batch</span>
                    <span className="font-mono text-indigo-400 lowercase">{config.maxBringMobs} mobs</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="30"
                    step="5"
                    value={config.maxBringMobs}
                    onChange={(e) => updateField('maxBringMobs', parseInt(e.target.value))}
                    className="w-full accent-indigo-500 bg-[#0a0a0c] border border-white/5 rounded-lg cursor-pointer h-2 outline-none"
                  />
                </div>
              </div>

              {/* Tween Speed and BTP Bypass Section */}
              <div className="p-4 bg-[#0e1612] border border-emerald-500/10 rounded-xl space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold text-emerald-300 block">Bypass Teleport (Mati & Respawn)</span>
                  <label className="relative inline-flex items-center cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={config.useBTP}
                      onChange={(e) => updateField('useBTP', e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-white/10 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
                  </label>
                </div>
                <span className="text-xs text-slate-500 block leading-normal">
                  Toggle bypass teleport (BTP). If destination is too far, triggers safe-kill state to instantly respawn at selected region instead of long tween travel times. Highly optimal for cross-island farm!
                </span>

                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="space-y-2">
                    <label className="text-[10px] font-semibold text-slate-500 uppercase">Tween Speed Far</label>
                    <input
                      type="number"
                      value={config.tweenSpeedFar}
                      onChange={(e) => updateField('tweenSpeedFar', parseInt(e.target.value) || 350)}
                      className="w-full bg-[#0a0a0c] border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-slate-200 outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-semibold text-slate-500 uppercase">Tween Speed Near</label>
                    <input
                      type="number"
                      value={config.tweenSpeedNear}
                      onChange={(e) => updateField('tweenSpeedNear', parseInt(e.target.value) || 350)}
                      className="w-full bg-[#0a0a0c] border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-slate-200 outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>
              </div>

              {/* Raid Auto Features */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-[#0a0a0c] border border-white/5 rounded-xl flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="text-sm font-semibold text-white block">Auto Factory Raid</span>
                    <span className="text-xs text-slate-500 block">Attacks Core dynamically in Sea 2.</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={config.autoFactory}
                      onChange={(e) => updateField('autoFactory', e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-white/10 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-500"></div>
                  </label>
                </div>

                <div className="p-4 bg-[#0a0a0c] border border-white/5 rounded-xl flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="text-sm font-semibold text-white block">Auto Pirates Castle Raid</span>
                    <span className="text-xs text-slate-500 block">Attacks waves in Sea 3 Castle.</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={config.autoRaidCastle}
                      onChange={(e) => updateField('autoRaidCastle', e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-white/10 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-500"></div>
                  </label>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
