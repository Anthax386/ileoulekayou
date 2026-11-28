export type MiningMethod = 'Ship' | 'ROC' | 'FPS' | string

export interface MineralZone {
  asteroides: string[]
  planettes: string[]
}

export interface MineralRecord {
  name: string
  zones: Record<string, MineralZone>
  'Mining Method': MiningMethod
  Radar?: Record<string, string>
  Raryty?: { FR?: string; EN?: string }
  'SellingLocation'?: string
  'refineLocation'?: string
  'needed refining'?: boolean
}
