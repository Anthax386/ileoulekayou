<script setup lang="ts">
import { computed, ref } from 'vue'
import { minerals, miningMethods } from '../data/minerals'
import { translate } from '../services/i18n'

const search = ref('')
const system = ref('Tous')
const method = ref('Tous')
const systems = computed(() => ['Tous', ...Array.from(new Set(minerals.flatMap((mineral) => Object.keys(mineral.zones ?? {})))).sort()])

const locations = computed(() => {
  const grouped = new Map<string, { system: string; name: string; type: string; minerals: string[]; methods: string[] }>()
  for (const mineral of minerals) {
    if (method.value !== 'Tous' && mineral['Mining Method'] !== method.value) continue
    for (const [zoneSystem, zone] of Object.entries(mineral.zones ?? {})) {
      if (system.value !== 'Tous' && zoneSystem !== system.value) continue
      for (const [type, names] of [[translate('asteroid'), zone.asteroides], [translate('planet'), zone.planettes]] as const) {
        for (const name of names) {
          const key = `${zoneSystem}|${type}|${name}`
          const entry = grouped.get(key) ?? { system: zoneSystem, name, type, minerals: [], methods: [] }
          if (!entry.minerals.includes(mineral.name)) entry.minerals.push(mineral.name)
          if (!entry.methods.includes(mineral['Mining Method'])) entry.methods.push(mineral['Mining Method'])
          grouped.set(key, entry)
        }
      }
    }
  }
  const term = search.value.toLowerCase().trim()
  return [...grouped.values()].filter((location) => !term || `${location.name} ${location.system} ${location.minerals.join(' ')}`.toLowerCase().includes(term)).sort((a, b) => a.name.localeCompare(b.name))
})
</script>

<template>
  <section class="page locations-page">
    <div class="page-heading"><div><span class="eyebrow">{{ translate('exploration') }}</span><h2>{{ translate('locations') }}</h2><p>{{ locations.length }} {{ translate('knownZones') }}</p></div><input v-model="search" class="search-input" :placeholder="translate('searchZone')" /></div>
    <div class="location-toolbar"><select v-model="system"><option v-for="item in systems" :key="item" :value="item">{{ item === 'Tous' ? translate('allSystems') : item }}</option></select><div class="location-methods"><button v-for="item in miningMethods" :key="item" :class="{ active: method === item }" @click="method = item">{{ item }}</button></div></div>
    <div class="location-grid"><article v-for="location in locations" :key="`${location.system}-${location.type}-${location.name}`" class="location-card"><div class="location-card-head"><span class="location-type">{{ location.type }}</span><span class="location-system">{{ location.system }}</span></div><h3>{{ location.name }}</h3><div class="location-minerals"><span v-for="ore in location.minerals" :key="ore">{{ ore }}</span></div><div class="location-card-foot"><span>{{ location.minerals.length }} {{ translate('minerals') }}</span><span>{{ location.methods.join(' · ') }}</span></div></article><div v-if="locations.length === 0" class="empty-state compact"><span>?</span><h3>{{ translate('noLocation') }}</h3><p>{{ translate('tryLocation') }}</p></div></div>
  </section>
</template>

