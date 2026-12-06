<script setup lang="ts">
import type { Component } from 'vue'

withDefaults(
  defineProps<{ title: string; tagline?: string; icon?: Component; img?: string; imgAlt?: string }>(),
  { imgAlt: '' },
)
</script>

<template>
  <section
    class="grid items-center gap-6 pt-8 lg:gap-10 lg:pt-12"
    :class="img && 'lg:grid-cols-[minmax(0,1fr)_clamp(300px,38%,540px)]'"
  >
    <div class="min-w-0">
      <h1 class="flex items-center gap-3 text-[clamp(1.5rem,6.5vw,3rem)] leading-tight font-extrabold sm:gap-4">
        <component :is="icon" v-if="icon" class="size-8 shrink-0 text-brand sm:size-12" />
        <span class="min-w-0 wrap-break-word">{{ title }}</span>
      </h1>
      <p v-if="tagline" class="tag-red mt-4 text-lg font-bold sm:text-xl">{{ tagline }}</p>
      <div class="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-white/90">
        <slot />
      </div>
    </div>

    <img
      v-if="img"
      :src="img"
      :alt="imgAlt"
      class="order-first mx-auto h-auto max-h-60 w-full max-w-xs object-contain
             sm:max-h-80 sm:max-w-sm
             lg:order-last lg:max-h-110 lg:max-w-none
             xl:max-h-125
             mask-[linear-gradient(to_bottom,#000_75%,transparent)]"
    />
  </section>
</template>