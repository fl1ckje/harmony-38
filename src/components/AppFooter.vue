<script setup lang="ts">
import { site } from '@/data/site'
</script>

<template>
  <footer class="border-t border-neon/30 px-4 py-8 text-center text-sm text-white/70">
    <p class="font-semibold text-white">ГАРМОНИЯ<span class="text-brand">_38</span> · {{ site.region }} · круглосуточно</p>
    <p class="mt-1"><a :href="site.phoneHref" class="underline">{{ site.phone }}</a></p>
    <p class="mx-auto mt-3 max-w-2xl text-xs">Имеются противопоказания. Необходима консультация специалиста.</p>
  </footer>
</template>
