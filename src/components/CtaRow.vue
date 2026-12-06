<script setup lang="ts">
import { Phone, CalendarDays } from '@lucide/vue'
import { site } from '@/data/site'

withDefaults(defineProps<{ primary?: string; secondary?: string }>(), {
  primary: 'Вызвать специалиста',
  secondary: 'Записаться на консультацию',
})
</script>

<template>
  <div class="flex flex-wrap gap-4 *:grow *:basis-72 *:text-center">
    <a :href="site.phoneHref" class="btn-red">
      <Phone class="size-6 shrink-0" /><span class="text-balance">{{ primary }}</span>
    </a>
    <RouterLink :to="{ name: 'contacts', hash: '#callback' }" class="btn-ghost">
      <CalendarDays class="size-6 shrink-0" /><span class="text-balance">{{ secondary }}</span>
    </RouterLink>
  </div>
</template>