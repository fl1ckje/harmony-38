<script setup lang="ts">
import { Info, Target, ShieldCheck, Stethoscope, HeartHandshake, Clock, MapPin, ChevronRight } from '@lucide/vue'
import PageHero from '@/components/PageHero.vue'
import CtaRow from '@/components/CtaRow.vue'
import Messengers from '@/components/Messengers.vue'
import { services } from '@/data/site'
import ServiceLink from '@/components/ServiceLink.vue'

const principles = [
  { t: 'Конфиденциальность', d: 'Полная анонимность и защита данных', i: ShieldCheck },
  { t: 'Профессионализм', d: 'Опытные врачи-наркологи и современный медицинский подход', i: Stethoscope },
  { t: 'Уважение и поддержка', d: 'Без осуждения, с пониманием и заботой', i: HeartHandshake },
  { t: 'Доступность', d: 'Помощь в удобное для вас время, круглосуточно', i: Clock },
]
const directions = ['Лечение алкогольной зависимости', 'Лечение наркотической зависимости', 'Вывод из запоя и детоксикация', 'Реабилитация и поддержка после лечения']
</script>

<template>
  <PageHero title="О нас" tagline="Профессиональная медицинская помощь при алкогольной и наркотической зависимости"
    :icon="Info">
    <p class="accent-line">«ГАРМОНИЯ_38» — наркологическая служба, оказывающая комплексную медицинскую помощь людям,
      столкнувшимся с алкогольной и наркотической зависимостью, а также их последствиями.</p>
    <p>Мы понимаем, что за каждой зависимостью стоит человек, его здоровье, семья и будущее. Наша задача — не просто
      снять симптомы, а помочь вернуть контроль над жизнью, здоровьем и внутреннюю гармонию.</p>
  </PageHero>

  <section class="glass mt-10 flex gap-5 p-6">
    <Target class="size-12 shrink-0 text-brand" />
    <div>
      <h2 class="text-2xl font-extrabold">Наша миссия</h2>
      <p class="mt-2 text-white/90">Помогать людям освобождаться от зависимости, возвращать физическое и психическое
        здоровье, поддерживать на пути к устойчивой трезвости и чистой жизни.</p>
    </div>
  </section>

  <h2 class="mt-12 text-center text-3xl font-extrabold">Наши принципы</h2>
  <div class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    <div v-for="p in principles" :key="p.t" class="glass p-5 text-center">
      <component :is="p.i" class="mx-auto size-10" />
      <h3 class="mt-3 font-bold">{{ p.t }}</h3>
      <p class="mt-1 text-sm text-white/80">{{ p.d }}</p>
    </div>
  </div>

  <div class="mt-12 grid gap-8 lg:grid-cols-2">
    <section>
      <h2 class="text-2xl font-extrabold">Наши направления</h2>
      <ul class="mt-4 space-y-3">
        <li v-for="d in directions" :key="d" class="glass px-5 py-4 font-semibold">{{ d }}</li>
      </ul>
    </section>
    <section>
      <h2 class="text-2xl font-extrabold">Чем мы помогаем</h2>
      <ul class="mt-4 space-y-3">
        <li v-for="s in services" :key="s.id">
          <ServiceLink :service="s.id" class="glass flex items-center gap-4 px-5 py-4">
            <component :is="s.icon" class="size-7 shrink-0" />
            <span class="flex-1"><b>{{ s.title }}</b><br /><span class="text-sm text-white/80">{{ s.text
                }}</span></span>
            <ChevronRight class="shrink-0 text-brand" />
          </ServiceLink>
        </li>
      </ul>
    </section>
  </div>

  <div class="mt-8 space-y-6">
    <CtaRow primary="Получить консультацию" secondary="Записаться на консультацию" />
    <Messengers />
  </div>
</template>
