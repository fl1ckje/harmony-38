<script setup lang="ts">
import { Star, Handshake, UsersRound, ShieldCheck, TrendingUp, PenLine } from '@lucide/vue'
import PageHero from '@/components/PageHero.vue'
import CtaRow from '@/components/CtaRow.vue'
import Messengers from '@/components/Messengers.vue'
import doctor from '@/assets/doctor_main.png'

// ВАЖНО: замените на реальные отзывы (с согласия авторов)
const reviews = [
  { name: 'Алексей, 38 лет', text: 'Спасибо команде ГАРМОНИЯ_38! Помогли выйти из длительного запоя. Врач приехал быстро, всё прошло спокойно и профессионально. Сейчас чувствую себя гораздо лучше, вернулся к нормальной жизни.' },
  { name: 'Марина, 32 года', text: 'Обратилась за помощью для близкого человека. Очень внимательные и компетентные специалисты. Поддержка, консультация и дальнейшие рекомендации дали реальный результат. Спасибо большое!' },
  { name: 'Сергей, 45 лет', text: 'Долго не решался обратиться, но это было правильное решение. Специалисты отнеслись с пониманием, без осуждения. Прошёл курс лечения, стал чувствовать себя другим человеком. Рекомендую ГАРМОНИЯ_38!' },
]
const badges = [{ i: Handshake, t: 'Реальные отзывы' }, { i: UsersRound, t: 'Истории выздоровления' }, { i: ShieldCheck, t: 'Доверие и поддержка' }, { i: TrendingUp, t: 'Положительная динамика' }]
</script>

<template>
  <PageHero title="Отзывы пациентов" tagline="Реальные истории и благодарность за помощь" :icon="Star" :img="doctor">
    <p class="accent-line">Мы ценим доверие каждого, кто обратился в «ГАРМОНИЯ_38». Здесь вы можете ознакомиться с отзывами людей, которым мы помогли справиться с алкогольной и наркотической зависимостью.</p>
  </PageHero>

  <ul class="glass mt-10 grid grid-cols-2 gap-4 p-5 lg:grid-cols-4">
    <li v-for="b in badges" :key="b.t" class="flex flex-col items-center gap-2 text-center text-sm font-semibold"><component :is="b.i" class="size-9" />{{ b.t }}</li>
  </ul>

  <div class="mt-8 space-y-4">
    <article v-for="r in reviews" :key="r.name" class="glass flex gap-5 p-5">
      <div class="grid size-16 shrink-0 place-items-center rounded-full bg-gradient-to-br from-orange-400 to-neon text-2xl font-extrabold" aria-hidden="true">{{ r.name[0] }}</div>
      <div class="flex-1">
        <div class="flex flex-wrap items-center justify-between gap-2"><h2 class="text-lg font-bold">{{ r.name }}</h2><span class="text-brand" aria-label="5 из 5">★★★★★</span></div>
        <p class="mt-2 text-white/90">«{{ r.text }}»</p>
      </div>
    </article>
  </div>

  <div class="mt-8 flex flex-col gap-4"><RouterLink :to="{ name: 'contacts', hash: '#callback' }" class="btn-ghost"><PenLine class="size-6" />Оставить свой отзыв</RouterLink>
    <CtaRow primary="Получить консультацию" /><Messengers /></div>
</template>
