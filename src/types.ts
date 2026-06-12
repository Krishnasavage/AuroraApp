export interface ScriptConfig {
  autoKen: boolean;
  desiredTeam: 'Marines' | 'Pirates';
  selectWeapon: 'Melee' | 'Blox Fruit' | 'Sword' | 'Gun';
  selectedFarmMode: 'Level' | 'Bone' | 'Cake Prince' | 'Tyrant Of The Skies';
  startFarm: boolean;
  autoFarmNear: boolean;
  acceptQuest: boolean;
  bringToggle: boolean;
  fastAttack: boolean;
  fastAttackMode: 'Normal Attack' | 'Fast Attack' | 'Super Attack' | 'Aurora Attack' | 'Super Rora Attack';
  brutalAttack: boolean;
  autoHaki: boolean;
  farmEliteHunt: boolean;
  stopWhenChalice: boolean;
  autoTushita: boolean;
  autoYama: boolean;
  completeTrials: boolean;
  cdkYama: boolean;
  cdkTushita: boolean;
  cdkLast: boolean;
  autoFactory: boolean;
  autoRaidCastle: boolean;
  useBTP: boolean;
  mobHeight: number;
  bringRange: number;
  maxBringMobs: number;
  tweenSpeedFar: number;
  tweenSpeedNear: number;
  fruitSkills: {
    Z: boolean;
    X: boolean;
    C: boolean;
    V: boolean;
    F: boolean;
  };
}

export type SeaWorld = 'World 1' | 'World 2' | 'World 3';

export interface ExecutorProfile {
  name: string;
  platform: 'PC' | 'Mobile' | 'Both';
  rating: number; // 0-100 rating
  status: 'Full Support' | 'Partial Support' | 'Unsupported';
  missingApis: string[];
  notes: string;
}
