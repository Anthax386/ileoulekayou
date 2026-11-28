<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { minerals } from '../data/minerals'
import { translate } from '../services/i18n'

const selectedMineral = ref(minerals[0])
const filters = reactive({ search: '', radar: '', location: '', methods: ['Ship', 'Hand'], systems: ['Stanton', 'Pyro', 'Nyx'], locationTypes: ['asteroides', 'planettes'], refining: ['required', 'not-required'], rarities: ['Legendary', 'Epic', 'Rare', 'Uncommon', 'Common'], sortBy: 'rarity', descending: true })
const rarityOptions = ['Legendary', 'Epic', 'Rare', 'Uncommon', 'Common']
const detailElement = ref<HTMLElement | null>(null)
const detailHeight = ref(0)
let detailObserver: ResizeObserver | undefined

const filteredMinerals = computed(() => {
  const result = minerals.filter((mineral) => {
    const text = filters.search.toLowerCase()
    const matchesSearch = !text || mineral.name.toLowerCase().includes(text)
    const matchesRadar = !filters.radar || Object.values(mineral.Radar ?? {}).some((value) => value.toLowerCase().includes(filters.radar.toLowerCase()))
    const matchesLocation = !filters.location || Object.entries(mineral.zones ?? {}).some(([zoneSystem, zone]) => zoneSystem.toLowerCase().includes(filters.location.toLowerCase()) || [...zone.asteroides, ...zone.planettes].some((name) => name.toLowerCase().includes(filters.location.toLowerCase())))
    const matchesMethod = filters.methods.length === 0 || filters.methods.includes(mineral['Mining Method'])
    const matchesSystem = filters.systems.length === 0 || filters.systems.some((item) => { const zone = mineral.zones?.[item]; return zone && (zone.asteroides.length || zone.planettes.length) })
    const matchesLocationType = filters.locationTypes.length === 0 || filters.locationTypes.some((type) => Object.values(mineral.zones ?? {}).some((zone) => zone[type as 'asteroides' | 'planettes'].length))
    const rarity = mineral.Raryty?.EN ?? ''
    const matchesRarity = filters.rarities.length === 0 || filters.rarities.length === rarityOptions.length || filters.rarities.includes(rarity)
    const matchesRefining = filters.refining.length === 0 || (filters.refining.includes('required') && mineral['needed refining']) || (filters.refining.includes('not-required') && !mineral['needed refining'])
    return matchesSearch && matchesRadar && matchesLocation && matchesMethod && matchesSystem && matchesLocationType && matchesRarity && matchesRefining
  })
  const rarityOrder: Record<string, number> = { Legendary: 5, Epic: 4, Rare: 3, Uncommon: 2, Common: 1 }
  return result.sort((a, b) => { const comparison = filters.sortBy === 'rarity' ? (rarityOrder[a.Raryty?.EN ?? ''] ?? 0) - (rarityOrder[b.Raryty?.EN ?? ''] ?? 0) : a.name.localeCompare(b.name); return filters.descending ? -comparison : comparison })
})

function toggleFilter(group: 'methods' | 'systems' | 'locationTypes' | 'refining' | 'rarities', value: string) {
  const values = filters[group] as string[]
  const index = values.indexOf(value)
  index >= 0 ? values.splice(index, 1) : values.push(value)
}

function locations(mineral: typeof minerals[number]) {
  return Object.entries(mineral.zones ?? {}).flatMap(([system, zone]) => [
    ...zone.asteroides.map((name) => ({ system, name, type: translate('asteroid') })),
    ...zone.planettes.map((name) => ({ system, name, type: translate('planet') })),
  ])
}

function updateDetailHeight() {
  detailHeight.value = detailElement.value?.offsetHeight ?? 0
}

watch(selectedMineral, async () => {
  await nextTick()
  updateDetailHeight()
})

onMounted(() => {
  if (detailElement.value) {
    detailObserver = new ResizeObserver(updateDetailHeight)
    detailObserver.observe(detailElement.value)
  }
  updateDetailHeight()
})

onBeforeUnmount(() => detailObserver?.disconnect())
</script>

<template>
  <section class="page ores-page">
    <div class="page-heading">
      <div><span class="eyebrow">{{ translate('reference') }}</span><h2>{{ translate('ores') }}</h2><p>{{ minerals.length }} {{ translate('oresCount') }}</p></div>
      <input name="search" v-model="filters.search" class="search-input" :placeholder="translate('searchOre')" />
    </div>
    <div class="ore-filter-panel">
      <input name="radar" v-model="filters.radar" :placeholder="translate('radarSignature')" />
      <input name="location" v-model="filters.location" :placeholder="translate('searchLocation')" />
      <div class="filter-group"><span>{{ translate('mining') }}</span><button v-for="item in ['Ship', 'Hand']" :key="item" :class="{ active: filters.methods.includes(item) }" @click="toggleFilter('methods', item)">{{ item }}</button></div>
      <div class="filter-group"><span>{{ translate('systems') }}</span><button v-for="item in ['Stanton', 'Pyro', 'Nyx']" :key="item" :class="{ active: filters.systems.includes(item) }" @click="toggleFilter('systems', item)">{{ item }}</button></div>
      <div class="filter-group"><span>{{ translate('locationType') }}</span><button :class="{ active: filters.locationTypes.includes('asteroides') }" @click="toggleFilter('locationTypes', 'asteroides')">{{ translate('asteroids') }}</button><button :class="{ active: filters.locationTypes.includes('planettes') }" @click="toggleFilter('locationTypes', 'planettes')">{{ translate('planets') }}</button></div>
      <div class="filter-group"><span>{{ translate('rarity') }}</span><button v-for="item in rarityOptions" :key="item" :class="{ active: filters.rarities.includes(item) }" @click="toggleFilter('rarities', item)">{{ item }}</button></div>
      <div class="filter-group"><span>{{ translate('refiningLabel') }}</span><button :class="{ active: filters.refining.includes('required') }" @click="toggleFilter('refining', 'required')">{{ translate('required') }}</button><button :class="{ active: filters.refining.includes('not-required') }" @click="toggleFilter('refining', 'not-required')">{{ translate('noRefining') }}</button></div>
      <div class="filter-group"><span>{{ translate('sort') }}</span><button :class="{ active: filters.sortBy === 'rarity' }" @click="filters.sortBy = 'rarity'">{{ translate('rarity') }}</button><button :class="{ active: filters.sortBy === 'name' }" @click="filters.sortBy = 'name'">{{ translate('name') }}</button><button class="direction-button" @click="filters.descending = !filters.descending">{{ filters.descending ? '↓' : '↑' }}</button></div>
    </div>
    <div class="ore-toolbar">
      <span class="result-count">{{ filteredMinerals.length }} {{ filteredMinerals.length > 1 ? translate('results') : translate('result') }}</span>
    </div>
    <div class="ore-layout">
      <div class="ore-list">
        <button v-for="mineral in filteredMinerals" :key="mineral.name" class="ore-row" :class="{ selected: selectedMineral.name === mineral.name }" @click="selectedMineral = mineral">
          <span class="ore-symbol">◈</span><span class="ore-name">{{ mineral.name }}</span><span class="ore-method">{{ mineral['Mining Method'] }}</span>
        </button>
        <div v-if="filteredMinerals.length === 0" class="empty-state compact"><span>?</span><h3>{{ translate('noOre') }}</h3><p>{{ translate('tryAnother') }}</p></div>
      </div>
      <article v-if="selectedMineral" ref="detailElement" class="ore-detail">
        <span class="eyebrow">{{ translate('resourceSheet') }}</span><h3>{{ selectedMineral.name }}</h3>
        <div class="detail-tags"><span>{{ selectedMineral['Mining Method'] }}</span><span>{{ selectedMineral.Raryty?.FR ?? translate('unknownRarity') }}</span></div>
        <div class="detail-block"><label>{{ translate('knownLocations') }}</label><div class="location-list"><span v-for="location in locations(selectedMineral)" :key="location.system + location.name"><b>{{ location.name }}</b><small>{{ location.system }} · {{ location.type }}</small></span></div></div>
        <a v-if="selectedMineral.SellingLocation" class="external-link" :href="selectedMineral.SellingLocation" target="_blank" rel="noreferrer">{{ translate('sellingStations') }}</a>
      </article>
    </div>
  </section>
</template>


