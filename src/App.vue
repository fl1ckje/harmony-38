<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import ServiceModal from '@/components/ServiceModal.vue'
</script>

<template>
  <AppHeader />
  <main class="mx-auto max-w-7xl overflow-x-clip px-4 pb-16 sm:px-6">
    <RouterView />
  </main>
  <AppFooter />
  <ServiceModal />
</template>