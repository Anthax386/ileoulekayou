const UEX_API_BASE = 'https://api.uexcorp.space/2.0';
const nameMapping = { Aluminium: 'Aluminum', Quantanium: 'Quantainium' };
export async function getMineralSellPrices(mineralName) {
    const searchName = nameMapping[mineralName] ?? mineralName;
    try {
        const commoditiesResponse = await fetch(`${UEX_API_BASE}/commodities`);
        if (!commoditiesResponse.ok)
            return [];
        const commodities = await commoditiesResponse.json();
        const commodity = commodities.data?.find((item) => item.name.toLowerCase() === searchName.toLowerCase() || item.code?.toLowerCase() === searchName.toLowerCase());
        if (!commodity)
            return [];
        const pricesResponse = await fetch(`${UEX_API_BASE}/commodities_prices?id_commodity=${commodity.id}`);
        if (!pricesResponse.ok)
            return [];
        const prices = await pricesResponse.json();
        return (prices.data ?? []).filter((price) => price.price_sell > 0 && price.status_sell !== 0);
    }
    catch {
        return [];
    }
}
