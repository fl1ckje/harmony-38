<script setup lang="ts">
import { ShieldCheck, Stethoscope, HeartHandshake } from '@lucide/vue'
</script>

<template>
  <ul class="flex flex-wrap gap-x-8 gap-y-3 font-semibold">
    <li class="flex items-center gap-2"><ShieldCheck class="size-7" />Конфиденциально</li>
    <li class="flex items-center gap-2"><Stethoscope class="size-7" />Профессионально</li>
    <li class="flex items-center gap-2"><HeartHandshake class="size-7" />Без осуждения</li>
  </ul>
</template>
