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
    <p>Иногда первый шаг к выздоровлению — это просто звонок. Не нужно оставаться один на один с проблемой или переживать, как добраться до клиники.</p>
    <p>Врач приедет к вам домой, внимательно оценит состояние и поможет определить дальнейшие действия.</p>
    <p>Мы оказываем помощь при алкогольной и наркотической зависимости, сохраняя тактичность, уважение и конфиденциальность.</p>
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
      <component :is="s.icon" class="size-9 shrink-0" /><span class="flex-1"><b>{{ s.title }}</b><br /><span class="text-sm text-white/80">{{ s.text }}</span></span><ChevronRight class="text-brand" />
    </li>
  </ul>

  <h2 class="mt-12 text-3xl font-extrabold">Как проходит выезд</h2>
  <ol class="glass mt-6 grid gap-6 p-6 sm:grid-cols-2 lg:grid-cols-4">
    <li v-for="(s, n) in steps" :key="s.t" class="flex items-center gap-4">
      <component :is="s.i" class="size-10 shrink-0" /><span class="font-semibold">{{ s.t }}</span>
      <ChevronRight v-if="n < steps.length - 1" class="ml-auto hidden text-brand lg:block" />
    </li>
  </ol>

  <div class="mt-10 space-y-6"><CtaRow primary="Вызвать врача на дом" secondary="Получить консультацию" /><Messengers /></div>
</template>
