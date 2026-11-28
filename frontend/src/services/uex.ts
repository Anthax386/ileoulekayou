const UEX_API_BASE = 'https://api.uexcorp.space/2.0'
const nameMapping: Record<string, string> = { Aluminium: 'Aluminum', Quantanium: 'Quantainium' }
export interface UexPrice { price_sell: number; terminal_name?: string; star_system_name?: string; planet_name?: string; status_sell?: number }
export async function getMineralSellPrices(mineralName: string): Promise<UexPrice[]> {
  const searchName = nameMapping[mineralName] ?? mineralName
  try {
    const commoditiesResponse = await fetch(`${UEX_API_BASE}/commodities`)
    if (!commoditiesResponse.ok) return []
    const commodities = await commoditiesResponse.json() as { data?: Array<{ id: number; name: string; code?: string }> }
    const commodity = commodities.data?.find((item) => item.name.toLowerCase() === searchName.toLowerCase() || item.code?.toLowerCase() === searchName.toLowerCase())
    if (!commodity) return []
    const pricesResponse = await fetch(`${UEX_API_BASE}/commodities_prices?id_commodity=${commodity.id}`)
    if (!pricesResponse.ok) return []
    const prices = await pricesResponse.json() as { data?: UexPrice[] }
    return (prices.data ?? []).filter((price) => price.price_sell > 0 && price.status_sell !== 0)
  } catch { return [] }
}
