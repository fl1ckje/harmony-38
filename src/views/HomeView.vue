<script setup lang="ts">
import { ChevronRight, Phone, CalendarDays } from '@lucide/vue'
import doctor from '@/assets/doctor_main.png'
import Pulse from '@/components/Pulse.vue'
import LogoMark from '@/components/LogoMark.vue'
import Trust from '@/components/Trust.vue'
import CtaRow from '@/components/CtaRow.vue'
import Messengers from '@/components/Messengers.vue'
import { services, site } from '@/data/site'
</script>

<template>
  <section class="grid items-center gap-4 pt-8 lg:grid-cols-[1.2fr_1fr] lg:pt-12">
    <div>
      <div class="flex items-center gap-3"><Pulse /><LogoMark class="h-16! w-20!" /><Pulse class="hidden sm:block" /></div>
      <h1 class="mt-2 text-5xl font-extrabold leading-none sm:text-7xl">ГАРМОНИЯ<span class="text-brand">_38</span></h1>
      <p class="mt-3 text-lg font-semibold uppercase tracking-wider sm:text-2xl">Наркологическая служба</p>
      <p class="mt-8 max-w-xl text-2xl font-extrabold leading-snug sm:text-4xl">
        Медицинская помощь при алкогольной и <span class="tag-red not-italic">наркотической</span> зависимости
      </p>
      <div class="mt-6"><Trust /></div>
      <div class="mt-8"><CtaRow /></div>
      <div class="mt-6"><Messengers /></div>
    </div>
    <img :src="doctor" alt="Врач-нарколог ГАРМОНИЯ_38"
      class="mx-auto max-h-140 w-auto object-contain mask-[linear-gradient(to_bottom,#000_75%,transparent)]" />
  </section>

  <section class="mt-14">
    <h2 class="flex items-center justify-center gap-4 text-2xl font-extrabold uppercase tracking-wide sm:text-3xl">
      <Pulse class="text-brand!" /> Наши услуги <Pulse class="text-brand!" />
    </h2>
    <div class="mt-6 grid gap-4 md:grid-cols-2">
      <RouterLink v-for="s in services" :key="s.title" to="/services" class="glass flex items-center gap-5 p-5 transition hover:bg-neon/20">
        <component :is="s.icon" class="size-10 shrink-0" />
        <span class="flex-1"><span class="block text-lg font-bold">{{ s.title }}</span><span class="text-sm text-white/80">{{ s.text }}</span></span>
        <ChevronRight class="size-7 text-brand" />
      </RouterLink>
    </div>
    <div class="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
      <a :href="site.phoneHref" class="btn-red"><Phone class="size-6" />{{ site.phone }}</a>
      <RouterLink :to="{ name: 'contacts', hash: '#callback' }" class="btn-ghost"><CalendarDays class="size-6" />Записаться на консультацию</RouterLink>
    </div>
  </section>
</template>
