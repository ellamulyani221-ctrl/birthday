const KEY = 'love-quest-progress-v1';
const defaults = { coins: 0, story: 'intro', goldenKey: false, memoryHearts: 0, unlocked: { woods: false, memory: false, lake: false, castle: false, birthday: false } };
export const progress = { ...defaults, ...JSON.parse(localStorage.getItem(KEY) || '{}') };
export function saveProgress() { localStorage.setItem(KEY, JSON.stringify(progress)); }
export function resetProgress() { Object.assign(progress, structuredClone(defaults)); saveProgress(); }