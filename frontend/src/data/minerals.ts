import rawMinerals from './minerals.json'
import type { MineralRecord } from '../types/mineral'

export const minerals = Object.entries(rawMinerals as Record<string, Omit<MineralRecord, 'name'>>)
  .map(([name, record]) => ({ name, ...record }))
  .sort((a, b) => a.name.localeCompare(b.name)) as MineralRecord[]

export const miningMethods = ['Tous', ...new Set(minerals.map((mineral) => mineral['Mining Method']))]
