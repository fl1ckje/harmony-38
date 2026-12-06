<script setup lang="ts">
import { openService } from '@/composables/useServiceModal'
import type { ServiceId } from '@/data/serviceDetails'

defineProps<{ service?: ServiceId | 'home-visit' }>()
</script>

<template>
  <RouterLink v-if="service === 'home-visit'" to="/home-visit"><slot /></RouterLink>
  <button v-else-if="service" type="button" class="w-full cursor-pointer text-left" @click="openService(service)"><slot /></button>
  <div v-else><slot /></div>
</template>