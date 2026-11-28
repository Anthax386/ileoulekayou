<script setup lang="ts">
import { translate } from '../services/i18n'
const stats = [
  { value: '36', key: 'oresReferenced', tone: 'orange' },
  { value: '42', key: 'miningZones', tone: 'blue' },
  { value: '18', key: 'refiningStations', tone: 'green' },
]
</script>

<template>
  <section class="page dashboard-page">
    <aside class="beta-notice"><strong>{{ translate('disclaimerTitle') || 'Application en bêta test' }}</strong><p>{{ translate('disclaimerBody') || 'Les données présentées peuvent être incomplètes ou incorrectes. Vérifie toujours les informations en jeu et partage tes retours pour nous aider à améliorer l’outil.' }}</p></aside>
    <div class="hero"><div><span class="eyebrow">{{ translate('center') }}</span><h2>{{ translate('prepareStart') }}<br /><em>{{ translate('prepareEnd') }}</em></h2><p>{{ translate('explore') }}</p></div><div class="hero-orbit">◈</div></div>
    <div class="stats-grid"><article v-for="stat in stats" :key="stat.key" class="stat-card" :class="`stat-${stat.tone}`"><strong>{{ stat.value }}</strong><span>{{ translate(stat.key as any) }}</span></article></div>
    <div class="section-heading"><div><span class="eyebrow">{{ translate('quickAccess') }}</span><h3>{{ translate('minerTools') }}</h3></div></div>
    <div class="tool-grid"><RouterLink to="/minerais" class="tool-card"><span>◈</span><div><h4>{{ translate('oreBase') }}</h4><p>{{ translate('oreBaseDesc') }}</p></div><b>→</b></RouterLink><RouterLink to="/localisations" class="tool-card"><span>⌖</span><div><h4>{{ translate('locationFinder') }}</h4><p>{{ translate('locationFinderDesc') }}</p></div><b>→</b></RouterLink><RouterLink to="/raffinage" class="tool-card"><span>◌</span><div><h4>{{ translate('refiningAdvisor') }}</h4><p>{{ translate('refiningAdvisorDesc') }}</p></div><b>→</b></RouterLink></div>
  </section>
</template>

