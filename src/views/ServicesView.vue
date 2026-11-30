<script setup lang="ts">
import { ClipboardList } from '@lucide/vue'
import PageHero from '@/components/PageHero.vue'
import CtaRow from '@/components/CtaRow.vue'
import { services, situations } from '@/data/site'
import doctor from '@/assets/doctor_main.png'

const all = [...services.filter((s) => s.title !== 'Выезд врача на дом'), ...situations.filter((s) => s.title !== 'Вывод из запоя')]
</script>

<template>
  <PageHero title="Услуги и цены" tagline="Стоимость определяется после консультации" :icon="ClipboardList" :img="doctor">
    <p>Точная цена зависит от состояния пациента и необходимого объёма помощи. Позвоните или оставьте заявку — врач назовёт стоимость до начала лечения.</p>
  </PageHero>

  <div class="mt-10 grid gap-4 md:grid-cols-2">
    <article v-for="s in all" :key="s.title" class="glass flex gap-5 p-6">
      <component :is="s.icon" class="size-10 shrink-0" />
      <div class="flex-1"><h2 class="text-xl font-bold">{{ s.title }}</h2><p class="mt-1 text-white/80">{{ s.text }}</p>
        <p class="mt-3 font-semibold text-neon">Цена: уточняйте у врача</p></div>
    </article>
  </div>
  <div class="mt-10"><CtaRow primary="Узнать стоимость" secondary="Получить консультацию" /></div>
</template>
