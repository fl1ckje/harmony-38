<script setup lang="ts">
import { site } from '@/data/site'

withDefaults(defineProps<{ label?: boolean;}>(), { label: true})

const items = [
  { name: 'Telegram', short: 'TG', href: site.links.telegram, cls: 'from-sky-400 to-sky-600'},
  { name: 'WhatsApp', short: 'WA', href: site.links.whatsapp, cls: 'from-green-400 to-green-600'},
  { name: 'VK', short: 'VK', href: site.links.vk, cls: 'from-blue-500 to-blue-700'},
  { name: 'MAX', short: 'MAX', href: site.links.max, cls: 'from-violet-500 to-purple-700'},
]
</script>

<template>
  <div class="flex items-center gap-3">
    <template v-if="label">
      <span class="text-sm font-semibold sm:text-base">Написать в мессенджере</span>
      <span class="mx-1 h-10 w-px bg-white/30" />
    </template>
    <template v-for="m in items" :key="m.name">
      <a :href="m.href" target="_blank" rel="noopener" :aria-label="m.name"
        class="grid size-12 place-items-center rounded-full bg-linear-to-b text-sm font-extrabold shadow-[0_0_16px_rgba(45,140,255,.6)] transition hover:scale-105"
        :class="m.cls">{{ m.short }}</a>
    </template>
    
  </div>
</template>
