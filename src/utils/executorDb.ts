import { ExecutorProfile } from '../types';

export const EXECUTORS: ExecutorProfile[] = [
  {
    name: 'Wave',
    platform: 'PC',
    rating: 92,
    status: 'Full Support',
    missingApis: [],
    notes: 'Premium PC executor with full UNC (Unified Naming Convention) specification, including full hookfunction, makefolder, and metatable modification support.',
  },
  {
    name: 'Solara',
    platform: 'PC',
    rating: 68,
    status: 'Partial Support',
    missingApis: ['hookfunction', 'sethiddenproperty', 'getrawmetatable'],
    notes: 'Free PC level 3/5 executor. It lacks deep hookfunction methods and sethiddenproperty, so simulation radius bypasses and safe death hooks might not function correctly.',
  },
  {
    name: 'Delta Mobile',
    platform: 'Mobile',
    rating: 88,
    status: 'Full Support',
    missingApis: [],
    notes: 'Extremely popular and stable Android / iOS exploit environment. Features excellent hookfunction support and file storage system integration.',
  },
  {
    name: 'Codex',
    platform: 'Mobile',
    rating: 85,
    status: 'Full Support',
    missingApis: [],
    notes: 'High-tier mobile emulator and native application exploiting system. Robust virtual input management and full fireproximityprompt functions.',
  },
  {
    name: 'Hydrogen',
    platform: 'Mobile',
    rating: 82,
    status: 'Full Support',
    missingApis: [],
    notes: 'A stable mobile utility client with full metatable manipulation privileges and file read/write controls.',
  },
  {
    name: 'Krampus',
    platform: 'PC',
    rating: 98,
    status: 'Full Support',
    missingApis: [],
    notes: 'Discontinued but was an ultra-top tier execution environment with bypass technology. Highest stability rates on PC.',
  },
  {
    name: 'Delta PC',
    platform: 'PC',
    rating: 74,
    status: 'Partial Support',
    missingApis: ['sethiddenproperty'],
    notes: 'Beta PC client that supports most file and hook operations but might have random crashes on setting sethiddenproperty inside rendering loop.',
  }
];

export function testExecutorCompatibility(rawCode: string, executor: ExecutorProfile): {
  score: number;
  unsupportedFeatures: string[];
  isCompatible: boolean;
  verdict: string;
} {
  // Extract patterns used in our script and check if the executor supports them
  const keyApis = {
    'makefolder / isfolder': /makefolder\s*\(|isfolder\s*\(/i,
    'writefile / readfile': /writefile\s*\(|readfile\s*\(/i,
    'getrawmetatable': /getrawmetatable\s*\(/i,
    'setreadonly': /setreadonly\s*\(/i,
    'hookfunction': /hookfunction\s*\(|newcclosure\s*\(/i,
    'sethiddenproperty / setscriptable': /sethiddenproperty\s*\(|setscriptable\s*\(/i,
    'fireclickdetector': /fireclickdetector\s*\(/i,
    'fireproximityprompt': /fireproximityprompt\s*\(/i,
  };

  const detectedApis: string[] = [];
  const unsupportedAPIsInExecutor: string[] = [];

  for (const [api, pattern] of Object.entries(keyApis)) {
    if (pattern.test(rawCode)) {
      detectedApis.push(api);
      // Check if executor lacks this api category
      const mapKey = api.split(' ')[0].split('/')[0].trim();
      const isMissing = executor.missingApis.some(m => m.toLowerCase().includes(mapKey.toLowerCase()));
      if (isMissing) {
        unsupportedAPIsInExecutor.push(api);
      }
    }
  }

  const baseScore = executor.rating;
  const deduction = unsupportedAPIsInExecutor.length * 15;
  const score = Math.max(0, baseScore - deduction);

  const isCompatible = unsupportedAPIsInExecutor.length === 0;
  let verdict = '';
  if (isCompatible && score >= 85) {
    verdict = 'Excellent compatibility! Your script will run flawlessly without any adjustments.';
  } else if (score >= 60) {
    verdict = `Partial compatibility. The script will load, but features depending on [${unsupportedAPIsInExecutor.join(', ')}] might trigger soft exceptions or fail silently.`;
  } else {
    verdict = `Weak compatibility. Highly recommended to upgrade to a better support model (Delta or Wave) to prevent instant crash or incomplete function loads.`;
  }

  return {
    score,
    unsupportedFeatures: unsupportedAPIsInExecutor,
    isCompatible,
    verdict
  };
}
