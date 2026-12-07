<script setup lang="ts">
import { Star, Handshake, UsersRound, ShieldCheck, TrendingUp, PenLine, Phone } from '@lucide/vue'
import PageHero from '@/components/PageHero.vue'
import Messengers from '@/components/Messengers.vue'
import { site } from '@/data/site'

// ВАЖНО: замените на реальные отзывы (с согласия авторов)
const reviews = [
  { name: 'Алексей, 38 лет', text: 'Спасибо команде! Помогли выйти из длительного запоя. Врач приехал быстро, всё прошло спокойно и профессионально. Сейчас чувствую себя гораздо лучше, вернулся к нормальной жизни.' },
  { name: 'Марина, 32 года', text: 'Обратилась за помощью для близкого человека. Очень внимательные и компетентные специалисты. Поддержка, консультация и дальнейшие рекомендации дали реальный результат. Спасибо большое!' },
  { name: 'Сергей, 45 лет', text: 'Долго не решался обратиться, но это было правильное решение. Специалисты отнеслись с пониманием. Прошёл курс лечения, стал чувствовать себя другим человеком. Рекомендую!' },
]
const badges = [{ i: Handshake, t: 'Реальные отзывы' }, { i: UsersRound, t: 'Истории выздоровления' }, { i: ShieldCheck, t: 'Доверие и поддержка' }, { i: TrendingUp, t: 'Положительная динамика' }]
</script>

<template>
  <PageHero title="Отзывы пациентов" tagline="Реальные истории и благодарность за помощь" :icon="Star">
    <p class="accent-line">Мы ценим доверие каждого, кто обратился в «ГАРМОНИЯ_38». Здесь вы можете ознакомиться с
      отзывами людей, которым мы помогли справиться с алкогольной и наркотической зависимостью.</p>
  </PageHero>

  <ul class="glass mt-10 grid grid-cols-2 gap-4 p-5 lg:grid-cols-4">
    <li v-for="b in badges" :key="b.t" class="flex flex-col items-center gap-2 text-center text-sm font-semibold">
      <component :is="b.i" class="size-9" />{{ b.t }}
    </li>
  </ul>

  <div class="mt-8 space-y-4">
    <article v-for="r in reviews" :key="r.name" class="glass flex gap-5 p-5">
      <div
        class="grid size-16 shrink-0 place-items-center rounded-full bg-linear-to-br from-orange-400 to-neon text-2xl font-extrabold"
        aria-hidden="true">{{ r.name[0] }}</div>
      <div class="flex-1">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-lg font-bold">{{ r.name }}</h2><span class="text-brand" aria-label="5 из 5">★★★★★</span>
        </div>
        <p class="mt-2 text-white/90">«{{ r.text }}»</p>
      </div>
    </article>
  </div>

  <div class="mx-auto mt-8 flex max-w-2xl flex-col gap-4">
    <RouterLink :to="{ name: 'contacts', hash: '#callback' }" class="btn-ghost w-full">
      <PenLine class="size-6 shrink-0" />Оставить свой отзыв
    </RouterLink>
    <a :href="site.phoneHref" class="btn-red w-full">
      <Phone class="size-6 shrink-0" />Получить консультацию
    </a>
    <Messengers class="mt-2" center />
  </div>
</template>
