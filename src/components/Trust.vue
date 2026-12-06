<script setup lang="ts">
import { ShieldCheck, Stethoscope, HeartHandshake } from '@lucide/vue'
</script>

<template>
  <ul class="flex flex-wrap gap-3 font-semibold">
    <li class="tag-red flex items-center gap-2 not-italic"><ShieldCheck class="size-6" />Конфиденциально</li>
    <li class="tag-red flex items-center gap-2 not-italic"><Stethoscope class="size-6" />Профессионально</li>
  </ul>
</template>