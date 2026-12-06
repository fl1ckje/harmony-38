<script setup lang="ts">
import { ChevronRight } from '@lucide/vue'
import Trust from '@/components/Trust.vue'
import CtaRow from '@/components/CtaRow.vue'
import Messengers from '@/components/Messengers.vue'
import { services, site } from '@/data/site'
import ServiceLink from '@/components/ServiceLink.vue'
import logoCross from '@/assets/logo_cross.png'
import doctor from '@/assets/doctor_main.png'
</script>

<template>
  <section class="grid items-center gap-6 pt-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:pt-12">
    <div class="min-w-0">
      <div class="flex items-center gap-[0.4em] text-[clamp(1.4rem,8.6vw,3rem)] xl:text-6xl">
        <img :src="logoCross" alt="" class="h-[1.9em] w-auto shrink-0 drop-shadow-[0_0_12px_rgba(45,140,255,.6)]" />
        <div class="min-w-0 whitespace-nowrap">
          <h1 class="text-[1em] leading-none font-extrabold">ГАРМОНИЯ<span class="text-brand">_38</span></h1>
          <p class="mt-[0.25em] text-[0.38em] font-medium tracking-wide text-white/70 uppercase">Наркологическая служба
          </p>
        </div>
      </div>
      <p class="mt-3 text-lg font-semibold tracking-wider uppercase sm:text-2xl">Наркологическая служба</p>
      <p class="mt-8 max-w-xl text-2xl leading-snug font-extrabold sm:text-4xl">
        Медицинская помощь при алкогольной и наркотической зависимости
      </p>
      <div class="mt-6">
        <Trust />
      </div>
      <div class="mt-8 max-w-xl">
        <CtaRow />
      </div>
      <div class="mt-6">
        <Messengers />
      </div>
    </div>
    <img :src="doctor" alt="Врач-нарколог ГАРМОНИЯ_38"
      class="mx-auto max-h-64 w-auto object-contain sm:max-h-80 lg:max-h-96 lg:justify-self-end mask-[linear-gradient(to_bottom,#000_75%,transparent)]" />
  </section>

  <section class="mt-14">
    <h2 class="text-center text-2xl font-extrabold tracking-wide uppercase sm:text-3xl">Наши услуги</h2>
    <div class="mt-6 grid gap-4 md:grid-cols-2">
      <ServiceLink v-for="s in services" :key="s.id" :service="s.id"
        class="glass flex items-center gap-5 p-5 transition hover:bg-neon/20">
        <component :is="s.icon" class="size-10 shrink-0" />
        <span class="flex-1"><span class="block text-lg font-bold">{{ s.title }}</span><span
            class="text-sm text-white/80">{{ s.text }}</span></span>
        <ChevronRight class="size-7 text-brand" />
      </ServiceLink>
    </div>
    <div class="mx-auto mt-8 max-w-2xl">
      <CtaRow :primary="site.phone" />
    </div>
  </section>
</template>