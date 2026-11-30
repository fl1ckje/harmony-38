<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Menu, X, MapPin } from '@lucide/vue'
import LogoMark from './LogoMark.vue'
import Messengers from './Messengers.vue'
import { nav, site } from '@/data/site'

const open = ref(false)
const route = useRoute()
watch(() => route.fullPath, () => (open.value = false))
watch(open, (v) => (document.body.style.overflow = v ? 'hidden' : ''))
</script>

<template>
  <header class="sticky top-0 z-40 px-3 pt-3 sm:px-6">
    <div class="glass mx-auto flex max-w-360 items-center gap-4 px-4 py-2.5 bg-night/80!">
      <button class="rounded-xl border border-neon/60 p-2 xl:hidden" aria-label="Открыть меню" @click="open = true">
        <Menu class="size-6" />
      </button>

      <RouterLink to="/" class="flex shrink-0 items-center gap-3">
        <LogoMark />
        <span class="leading-tight">
          <span class="block whitespace-nowrap text-lg font-extrabold sm:text-xl">ГАРМОНИЯ<span class="text-brand">_38</span></span>
          <span class="hidden whitespace-nowrap text-[11px] font-medium uppercase tracking-wide text-white/70 sm:block">Наркологическая служба</span>
        </span>
      </RouterLink>

      <span class="hidden h-10 w-px shrink-0 bg-white/30 xl:block" aria-hidden="true" />

      <nav class="hidden flex-1 items-center justify-between gap-0.5 xl:flex" aria-label="Основное меню">
        <RouterLink v-for="item in nav" :key="item.to" :to="item.to"
          class="flex items-center gap-2 whitespace-nowrap rounded-full border border-transparent px-2.5 py-2 text-[13px] font-semibold text-white/90 transition hover:text-white 2xl:px-3 2xl:text-sm"
          active-class="!border-neon !bg-neon/20 shadow-[0_0_14px_rgba(45,140,255,.6)]">
          <component :is="item.icon" class="hidden size-4 2xl:block" />{{ item.label }}
        </RouterLink>
      </nav>

      <!-- <span class="ml-auto flex items-center gap-1 text-right text-xs font-semibold leading-tight">
        <MapPin class="size-5 text-white" />{{ site.region }}
      </span> -->
    </div>

    <div v-if="open" class="fixed inset-0 z-50 overflow-y-auto bg-night p-5 xl:hidden" role="dialog" aria-modal="true">
      <div class="flex items-start justify-between">
        <div class="flex items-center gap-3">
          <LogoMark />
          <div class="leading-tight">
            <div class="text-xl font-extrabold">ГАРМОНИЯ<span class="text-brand">_38</span></div>
            <div class="text-sm text-white/80">Наркологическая служба<br />Иркутск</div>
          </div>
        </div>
        <button aria-label="Закрыть меню" @click="open = false"><X class="size-9" /></button>
      </div>

      <nav class="mt-6 flex flex-col" aria-label="Меню">
        <RouterLink v-for="item in nav" :key="item.to" :to="item.to"
          class="flex items-center gap-5 border-b border-neon/30 px-4 py-3.5 text-xl font-semibold"
          active-class="!rounded-2xl !border !border-neon bg-neon/20 shadow-[0_0_20px_rgba(45,140,255,.45)]">
          <component :is="item.icon" class="size-7" />{{ item.label }}
        </RouterLink>
      </nav>

      <a :href="site.phoneHref" class="btn-red mt-8 w-full text-xl">Вызвать специалиста</a>
      <div class="mt-6 flex justify-center"><Messengers :label="false" /></div>
      <p class="mt-6 flex items-center justify-center gap-2 border-t border-white/20 pt-5 font-semibold">
        <MapPin class="size-5 text-brand" />Иркутск и Иркутский район
      </p>
    </div>
  </header>
</template>
