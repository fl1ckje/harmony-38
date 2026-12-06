<script setup lang="ts">
import { ClipboardList } from '@lucide/vue'
import PageHero from '@/components/PageHero.vue'
import CtaRow from '@/components/CtaRow.vue'
import ServiceLink from '@/components/ServiceLink.vue'
import { services, situations } from '@/data/site'
import doctor from '@/assets/doctor_main.png'

const all = [
  ...services.filter((s) => s.id !== 'home-visit'),
  ...situations.filter((s) => s.title !== 'Вывод из запоя').map((s) => ({ ...s, id: undefined })),
]
</script>

<template>
  <PageHero title="Услуги и цены" tagline="Стоимость определяется после консультации" :icon="ClipboardList" :img="doctor">
    <p>Точная цена зависит от состояния пациента и необходимого объёма помощи. Позвоните или оставьте заявку — врач назовёт стоимость до начала лечения.</p>
  </PageHero>

  <div class="mt-10 grid gap-4 md:grid-cols-2">
    <ServiceLink v-for="s in all" :key="s.title" :service="s.id"
      class="glass flex gap-5 p-6 transition" :class="s.id && 'hover:bg-neon/20'">
      <component :is="s.icon" class="size-10 shrink-0" />
      <span class="block flex-1">
        <span class="block text-xl font-bold">{{ s.title }}</span>
        <span class="mt-1 block text-white/80">{{ s.text }}</span>
        <span class="mt-3 flex items-center justify-between gap-3 font-semibold">
          <span class="text-neon">Цена: уточняйте у врача</span>
          <span v-if="s.id" class="text-brand">Подробнее →</span>
        </span>
      </span>
    </ServiceLink>
  </div>
  <div class="mt-10"><CtaRow primary="Узнать стоимость" secondary="Получить консультацию" /></div>
</template>