<script setup lang="ts">
import { currentLocale, toggleLocale, translate } from '../../services/i18n'
const links = [
  { to: '/dashboard', key: 'overview', icon: '⌂' },
  { to: '/minerais', key: 'ores', icon: '◈' },
  { to: '/localisations', key: 'locations', icon: '⌖' },
  { to: '/raffinage', key: 'refining', icon: '◌' },
]
</script>

<template>
  <aside class="sidebar">
    <div class="brand"><span class="brand-mark">✦</span><div><strong>ILÉOULEKAYOU</strong><small>MINING GUIDE</small></div></div>
    <nav><RouterLink v-for="link in links" :key="link.to" :to="link.to"><span class="nav-icon">{{ link.icon }}</span>{{ translate(link.key as any) }}</RouterLink></nav>
    <button class="language-toggle" type="button" @click="toggleLocale"><span>{{ currentLocale.toUpperCase() }}</span><b>&lt;&gt;</b><span>{{ currentLocale === 'fr' ? 'EN' : 'FR' }}</span></button>
    <div class="sidebar-footer"><span class="status-dot"></span><span>{{ translate('version') }}<br /><small>{{ translate('live') }}</small></span></div>
  </aside>
</template>
