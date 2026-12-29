<script setup lang="ts">
import { site, legal } from '@/data/site'
</script>

<template>
  <footer class="border-t border-neon/30 px-4 py-8 text-center text-sm text-white/70">
    <p class="font-semibold text-white">ГАРМОНИЯ<span class="text-brand">_38</span> · {{ site.region }} · круглосуточно</p>
    <p class="mt-1"><a :href="site.phoneHref" class="underline">{{ site.phone }}</a></p>
    <p class="mx-auto mt-3 max-w-2xl text-xs">Имеются противопоказания. Необходима консультация специалиста.</p>

    <div class="mx-auto mt-4 max-w-3xl space-y-1 border-t border-white/10 pt-4 text-xs text-white/50">
      <p>{{ legal.entityFull }} · ОГРН {{ legal.ogrn }} · ИНН {{ legal.inn }}</p>
      <p>Лицензия {{ legal.license.authority }} № {{ legal.license.number }} от {{ legal.license.date }}</p>
      <p>
        <RouterLink :to="{ name: 'contacts', hash: '#requisites' }" class="underline hover:text-white">
          Реквизиты и юридическая информация
        </RouterLink>
      </p>
    </div>
  </footer>
</template>