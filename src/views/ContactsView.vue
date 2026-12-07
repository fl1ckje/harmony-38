<script setup lang="ts">
import { ref } from 'vue'
import { Headset, Clock, MapPin, ClipboardList, Phone, Send, Lock } from '@lucide/vue'
import PageHero from '@/components/PageHero.vue'
import Messengers from '@/components/Messengers.vue'
import { site } from '@/data/site'

const name = ref('')
const phone = ref('')

// Статический сайт: заявка уходит в WhatsApp с готовым текстом
function submit() {
  const text = `Здравствуйте! Прошу перезвонить. Имя: ${name.value}. Телефон: ${phone.value}.`
  window.open(`${site.links.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
}
</script>

<template>
  <PageHero title="Контакты" tagline="Мы на связи, когда нужна помощь" :icon="Headset">
    <p>Свяжитесь с нами удобным способом, чтобы получить консультацию, вызвать врача на дом или записаться на лечение.
    </p>
  </PageHero>

  <div class="mt-10 grid gap-6 lg:grid-cols-2">
    <div class="space-y-4">
      <a :href="site.phoneHref" class="btn-red w-full text-2xl">
        <Phone class="size-7" />{{ site.phone }}
      </a>
      <Messengers center />
      <ul class="space-y-3">
        <li class="glass flex items-center gap-4 p-5">
          <Clock class="size-9 shrink-0" /><span><b>Режим работы</b><br />Круглосуточно, без выходных — 24/7</span>
        </li>
        <li class="glass flex items-center gap-4 p-5">
          <MapPin class="size-9 shrink-0" /><span><b>Зона обслуживания</b><br />г. Иркутск и Иркутский район</span>
        </li>
        <li class="glass flex items-center gap-4 p-5">
          <ClipboardList class="size-9 shrink-0" /><span><b>Форма обращения</b><br />Выезд на дом, консультация,
            лечение</span>
        </li>
      </ul>
    </div>

    <form id="callback" class="glass space-y-4 p-6" @submit.prevent="submit">
      <h2 class="text-2xl font-extrabold">Обратная связь</h2>
      <p class="text-white/80">Оставьте заявку — мы свяжемся с вами</p>
      <input v-model="name" required placeholder="Ваше имя" autocomplete="name"
        class="w-full rounded-xl border border-neon/50 bg-night/70 px-4 py-3.5 outline-none focus:border-neon" />
      <input v-model="phone" required type="tel" placeholder="Номер телефона" autocomplete="tel"
        class="w-full rounded-xl border border-neon/50 bg-night/70 px-4 py-3.5 outline-none focus:border-neon" />
      <button class="btn-red w-full">
        <Send class="size-5" />Получить консультацию
      </button>
      <p class="flex items-center gap-2 text-sm text-white/70">
        <Lock class="size-4" />Ваше обращение останется конфиденциальным
      </p>
    </form>
  </div>
</template>
