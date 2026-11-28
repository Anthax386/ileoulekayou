import rawMinerals from './minerals.json';
export const minerals = Object.entries(rawMinerals)
    .map(([name, record]) => ({ name, ...record }))
    .sort((a, b) => a.name.localeCompare(b.name));
export const miningMethods = ['Tous', ...new Set(minerals.map((mineral) => mineral['Mining Method']))];
