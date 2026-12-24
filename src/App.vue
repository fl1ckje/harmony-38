<script setup lang="ts">
import { computed } from 'vue'
import { useHead } from '@unhead/vue'
import { useRoute } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import ServiceModal from '@/components/ServiceModal.vue'

const route = useRoute()

const title = computed(() => {
  const t = route.meta.title
  return typeof t === 'string' ? `${t} — ГАРМОНИЯ_38` : 'ГАРМОНИЯ_38'
})

useHead({
  title,
  htmlAttrs: { lang: 'ru' },
})
</script>

<template>
  <AppHeader />
  <main class="mx-auto max-w-7xl overflow-x-clip px-4 pb-16 sm:px-6">
    <RouterView />
  </main>
  <AppFooter />
  <ServiceModal />
</template>