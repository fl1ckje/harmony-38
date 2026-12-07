<script setup lang="ts">
import { Home, Timer, ShieldCheck, BriefcaseMedical, Phone, Car, Droplets, ClipboardCheck, ChevronRight } from '@lucide/vue'
import PageHero from '@/components/PageHero.vue'
import Trust from '@/components/Trust.vue'
import CtaRow from '@/components/CtaRow.vue'
import Messengers from '@/components/Messengers.vue'
import { situations } from '@/data/site'
import homeVisit from '@/assets/home_visit.png'

const facts = [
  { i: Timer, t: 'Быстрый выезд', d: 'от 30 минут' },
  { i: ShieldCheck, t: 'Анонимно', d: 'и конфиденциально' },
  { i: Home, t: 'Помощь в комфортных', d: 'домашних условиях' },
  { i: BriefcaseMedical, t: 'Опытный врач-нарколог', d: 'и необходимое оборудование' },
]
const steps = [
  { i: Phone, t: 'Оставляете заявку' }, { i: Car, t: 'Врач выезжает к вам домой' },
  { i: Droplets, t: 'Проводит необходимые процедуры' }, { i: ClipboardCheck, t: 'Даёт рекомендации по дальнейшему лечению' },
]
</script>

<template>
  <PageHero title="Выезд врача на дом" tagline="Когда помощь нужна здесь и сейчас" :icon="Home" :img="homeVisit">
    <p>Иногда первый шаг к выздоровлению — это просто звонок. Не нужно оставаться один на один с проблемой или
      переживать, как добраться до клиники.</p>
    <p>Врач приедет к вам домой, внимательно оценит состояние и поможет определить дальнейшие действия.</p>
    <p>Мы оказываем помощь при алкогольной и наркотической зависимости, сохраняя тактичность, уважение и
      конфиденциальность.</p>
    <Trust />
  </PageHero>

  <div class="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
    <div v-for="f in facts" :key="f.t" class="glass min-w-0 p-3 text-center sm:p-5">
      <component :is="f.i" class="mx-auto size-9 sm:size-10" />
      <p class="mt-3 text-[15px] leading-snug font-bold wrap-break-word hyphens-auto sm:text-base">{{ f.t }}</p>
      <p class="text-[13px] leading-snug text-white/80 wrap-break-word hyphens-auto sm:text-sm">{{ f.d }}</p>
    </div>
  </div>

  <h2 class="mt-12 text-center text-3xl font-extrabold">В каких ситуациях мы выезжаем</h2>
  <ul class="mt-6 grid gap-4 md:grid-cols-2">
    <li v-for="s in situations" :key="s.title" class="glass flex items-center gap-4 p-5">
      <component :is="s.icon" class="size-9 shrink-0" /><span class="flex-1"><b>{{ s.title }}</b><br /><span
          class="text-sm text-white/80">{{ s.text }}</span></span>
    </li>
  </ul>

  <h2 class="mt-12 text-3xl font-extrabold">Как проходит выезд</h2>
  <ol class="glass mt-6 flex flex-col p-4 md:flex-row md:items-start md:gap-2 md:p-6">
    <template v-for="(s, n) in steps" :key="s.t">
      <li class="flex items-center gap-4 py-1.5 md:flex-1 md:flex-col md:gap-3 md:py-0 md:text-center">
        <component :is="s.i" class="size-9 shrink-0 md:size-10" />
        <span class="text-sm leading-snug font-semibold text-balance hyphens-none lg:text-base">{{ s.t }}</span>
      </li>
      <li v-if="n < steps.length - 1" aria-hidden="true" class="flex w-9 justify-center md:mt-2 md:w-auto md:shrink-0">
        <ChevronRight class="size-5 rotate-90 text-brand md:size-6 md:rotate-0" stroke-width="3" />
      </li>
    </template>
  </ol>

  <div class="mt-10 space-y-6">
    <CtaRow primary="Вызвать врача на дом" secondary="Получить консультацию" />
    <Messengers />
  </div>
</template>
