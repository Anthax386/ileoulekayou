<script setup lang="ts">
import AppSidebar from './components/layout/AppSidebar.vue'
import { translate } from './services/i18n'
</script>

<template>
  <div class="app-shell">
    <AppSidebar />
    <main class="main-content">
      <header class="topbar">
        <div><span class="eyebrow">Star Citizen / Mining intelligence</span><h1>Iléoulekayou</h1></div>
        <div class="topbar-status"><span class="status-dot"></span> {{ translate('ready') }}</div>
      </header>
      <RouterView />
    </main>
  </div>
</template>
