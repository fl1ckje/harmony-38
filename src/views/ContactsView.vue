<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { Headset, Clock, MapPin, ClipboardList, Phone, Send, Lock } from '@lucide/vue'
import PageHero from '@/components/PageHero.vue'
import Messengers from '@/components/Messengers.vue'
import { site, legal } from '@/data/site'
import { sendToWorker } from '@/lib/sendToWorker'

const PHONE_PLACEHOLDER = '+7 (999) 123-45-67'

const name = ref('')
const phone = ref('')
const website = ref('')
const status = ref<'idle' | 'sending' | 'ok' | 'error'>('idle')
const errorMessage = ref('')

/** Оставляет только цифры и приводит к формату +7 (XXX) XXX-XX-XX */
function formatPhone(value: string): string {
  let digits = value.replace(/\D/g, '')
  if (!digits) return ''
  if (digits.startsWith('8')) digits = '7' + digits.slice(1)
  else if (!digits.startsWith('7')) digits = '7' + digits
  digits = digits.slice(0, 11) // +7 и 10 цифр = 11
  const p = digits.slice(1)
  let out = '+7'
  if (p.length > 0) out += ` (${p.slice(0, 3)}`
  if (p.length >= 3) out += ')'
  if (p.length > 3) out += ` ${p.slice(3, 6)}`
  if (p.length > 6) out += `-${p.slice(6, 8)}`
  if (p.length > 8) out += `-${p.slice(8, 10)}`
  return out
}

async function onPhoneInput(e: Event) {
  const input = e.target as HTMLInputElement
  phone.value = formatPhone(input.value)
  await nextTick()
  input.setSelectionRange(input.value.length, input.value.length)
}

async function onPhonePaste(e: ClipboardEvent) {
  e.preventDefault()
  const pasted = e.clipboardData?.getData('text') ?? ''
  phone.value = formatPhone(pasted)
  await nextTick()
  const input = e.target as HTMLInputElement
  input.setSelectionRange(input.value.length, input.value.length)
}

const phoneDigits = computed(() => phone.value.replace(/\D/g, ''))
const phoneValid = computed(() => phoneDigits.value.length === 11)

async function submit() {
  if (status.value === 'sending') return
  errorMessage.value = ''

  if (!name.value.trim()) {
    status.value = 'error'
    errorMessage.value = 'Укажите ваше имя.'
    return
  }

  if (!phoneValid.value) {
    status.value = 'error'
    errorMessage.value = `Введите номер телефона в формате ${PHONE_PLACEHOLDER}.`
    return
  }

  status.value = 'sending'
  try {
    await sendToWorker({
      type: 'lead',
      name: name.value.trim(),
      phone: phone.value,
      website: website.value
    })
    status.value = 'ok'
    name.value = phone.value = ''
  } catch {
    status.value = 'error'
    errorMessage.value = 'Не удалось отправить заявку. Попробуйте позже.'
  }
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
          <MapPin class="size-9 shrink-0" /><span><b>Адрес офиса</b><br />{{ legal.officeAddress }}</span>
        </li>
        <li class="glass flex items-center gap-4 p-5">
          <ClipboardList class="size-9 shrink-0" /><span><b>Форма обращения</b><br />Выезд на дом, консультация,
            лечение</span>
        </li>
      </ul>
    </div>

    <form id="callback" class="glass relative space-y-4 p-6" @submit.prevent="submit">
      <h2 class="text-2xl font-extrabold">Обратная связь</h2>
      <p class="text-white/80">Оставьте заявку — мы свяжемся с вами</p>

      <input v-model="name" required maxlength="100" placeholder="Ваше имя" autocomplete="name"
        class="w-full rounded-xl border border-neon/50 bg-night/70 px-4 py-3.5 outline-none focus:border-neon" />
      <input :value="phone" @input="onPhoneInput" @paste="onPhonePaste" required type="tel" inputmode="tel"
        autocomplete="tel" :placeholder="PHONE_PLACEHOLDER" :class="[
          'w-full rounded-xl border bg-night/70 px-4 py-3.5 outline-none focus:border-neon',
          phone && !phoneValid ? 'border-brand' : 'border-neon/50',
        ]" />
      <input v-model="website" type="text" tabindex="-1" autocomplete="off" aria-hidden="true"
        class="absolute left-[-9999px] h-0 w-0 opacity-0" />

      <label class="flex items-start gap-3 text-sm text-white/80">
        <input type="checkbox" required class="mt-1 size-4 shrink-0 accent-brand" />
        <span>Согласен на обработку персональных данных для связи со мной</span>
      </label>

      <button class="btn-red w-full disabled:opacity-60" :disabled="status === 'sending'">
        <Send class="size-5 shrink-0" />{{ status === 'sending' ? 'Отправляем…' : 'Получить консультацию' }}
      </button>

      <p v-if="status === 'ok'" class="rounded-xl bg-green-500/20 p-3 text-sm font-semibold" role="status">
        Заявка отправлена. Мы свяжемся с вами в ближайшее время.
      </p>
      <p v-if="status === 'error'" class="rounded-xl bg-brand/20 p-3 text-sm font-semibold" role="alert">
        {{ errorMessage }}
        <!-- Позвоните нам: <a :href="site.phoneHref" class="underline">{{ site.phone }}</a> -->
      </p>

      <p class="flex items-center gap-2 text-sm text-white/70">
        <Lock class="size-4 shrink-0" />Ваше обращение останется конфиденциальным
      </p>
    </form>
  </div>
  <section id="requisites" class="glass mt-10 p-6">
    <h2 class="text-2xl font-extrabold">Реквизиты</h2>
    <dl class="mt-4 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-[max-content_1fr]">
      <dt class="font-semibold text-white/80">Юридическое лицо</dt>
      <dd>{{ legal.entityFull }}</dd>
      <dt class="font-semibold text-white/80">ОГРН</dt>
      <dd>{{ legal.ogrn }}</dd>
      <dt class="font-semibold text-white/80">ИНН</dt>
      <dd>{{ legal.inn }}</dd>
      <dt class="font-semibold text-white/80">Юридический адрес</dt>
      <dd>{{ legal.legalAddress }}</dd>
      <dt class="font-semibold text-white/80">Адрес офиса в Иркутске</dt>
      <dd>{{ legal.officeAddress }}</dd>
      <dt class="font-semibold text-white/80">Медицинская лицензия</dt>
      <dd>№ {{ legal.license.number }} от {{ legal.license.date }}, выдана {{ legal.license.authority }}</dd>
    </dl>
  </section>
</template>
