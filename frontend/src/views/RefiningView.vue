<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { minerals } from '../data/minerals'
import refiningData from '../data/refining-yields.json'
import { getMineralSellPrices, type UexPrice } from '../services/uex'
import { currentLocale, translate } from '../services/i18n'

const selectedMineral = ref('Quantanium')
const prices = ref<UexPrice[]>([])
const pricesLoading = ref(false)
const stations = computed(() => {
  const records = (refiningData as { stations: Record<string, { name: string; yields: Record<string, number> }> }).stations
  return Object.entries(records).map(([code, station]) => ({ code, name: station.name, bonus: station.yields[selectedMineral.value] ?? 0 })).sort((a, b) => b.bonus - a.bonus)
})
const selected = computed(() => minerals.find((mineral) => mineral.name === selectedMineral.value))
const bestPrice = computed(() => prices.value.length ? Math.max(...prices.value.map((price) => price.price_sell)) : 0)
const averagePrice = computed(() => prices.value.length ? Math.round(prices.value.reduce((total, price) => total + price.price_sell, 0) / prices.value.length) : 0)

async function loadPrices() {
  pricesLoading.value = true
  prices.value = await getMineralSellPrices(selectedMineral.value)
  pricesLoading.value = false
}

watch(selectedMineral, loadPrices, { immediate: true })
</script>

<template>
  <section class="page refining-page">
    <div class="page-heading"><div><span class="eyebrow">{{ translate('optimization') }}</span><h2>{{ translate('refining') }}</h2><p>{{ translate('refiningDesc') }}</p></div><select v-model="selectedMineral" class="search-input refining-select"><option v-for="mineral in minerals" :key="mineral.name" :value="mineral.name">{{ mineral.name }}</option></select></div>
    <div class="refining-summary"><span class="ore-symbol">◌</span><div><strong>{{ selected?.name }}</strong><small>{{ translate('method') }} {{ selected?.['Mining Method'] }} · {{ stations.length }} {{ translate('stationsReferenced') }}</small></div><div class="price-summary"><small>{{ translate('averagePrice') }}</small><strong>{{ pricesLoading ? translate('loading') : averagePrice ? `${averagePrice.toLocaleString(currentLocale === 'fr' ? 'fr-FR' : 'en-US')} aUEC/SCU` : translate('unavailable') }}</strong><small v-if="bestPrice">{{ translate('bestPrice') }} {{ bestPrice.toLocaleString(currentLocale === 'fr' ? 'fr-FR' : 'en-US') }} aUEC</small></div></div>
    <div class="refining-table"><div class="refining-row refining-head"><span>{{ translate('station') }}</span><span>{{ translate('systems') }}</span><span>{{ translate('bonus') }}</span></div><div v-for="station in stations" :key="station.code" class="refining-row"><strong>{{ station.name }}</strong><span>{{ station.code }}</span><b :class="{ negative: station.bonus < 0 }">{{ station.bonus > 0 ? '+' : '' }}{{ station.bonus }} %</b></div></div>
  </section>
</template>

