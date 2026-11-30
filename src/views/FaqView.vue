<script setup lang="ts">
import { CircleHelp } from '@lucide/vue'
import PageHero from '@/components/PageHero.vue'
import CtaRow from '@/components/CtaRow.vue'
import doctor from '@/assets/doctor_main.png'

// Тексты-заглушки: проверьте и отредактируйте вместе с врачом
const faq = [
  { q: 'Как быстро приедет врач?', a: 'Выезд возможен от 30 минут по Иркутску и Иркутскому району. Точное время назовёт диспетчер при звонке.' },
  { q: 'Вы работаете круглосуточно?', a: 'Да, мы на связи 24/7, без выходных.' },
  { q: 'Будет ли информация о лечении конфиденциальной?', a: 'Да. Обращение анонимно, данные не передаются третьим лицам. Подробнее — на странице «Конфиденциальность».' },
  { q: 'Можно ли обратиться за помощью для близкого человека?', a: 'Да. Позвоните или напишите нам — врач подскажет, как действовать в вашей ситуации.' },
  { q: 'Сколько стоит помощь?', a: 'Стоимость зависит от состояния и объёма помощи. Врач назовёт цену до начала лечения.' },
]
</script>

<template>
  <PageHero title="Вопросы и ответы" tagline="Ответы на частые вопросы" :icon="CircleHelp" :img="doctor"/>
  <div class="mt-10 space-y-3">
    <details v-for="f in faq" :key="f.q" class="glass group p-5">
      <summary class="cursor-pointer list-none text-lg font-bold marker:hidden">{{ f.q }}</summary>
      <p class="mt-3 text-white/85">{{ f.a }}</p>
    </details>
  </div>
  <div class="mt-10"><CtaRow primary="Задать вопрос врачу" secondary="Получить консультацию" /></div>
</template>
