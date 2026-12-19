<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { Info, Target, ShieldCheck, Stethoscope, HeartHandshake, Clock, ChevronRight, ChevronLeft, ZoomIn, X } from '@lucide/vue'
import PageHero from '@/components/PageHero.vue'
import CtaRow from '@/components/CtaRow.vue'
import Messengers from '@/components/Messengers.vue'
import { services } from '@/data/site'
import ServiceLink from '@/components/ServiceLink.vue'

import license1 from '@/assets/license/license-1.jpg'
import license2 from '@/assets/license/license-2.jpg'
import license3 from '@/assets/license/license-3.jpg'

const principles = [
  { t: 'Конфиденциальность', d: 'Полная анонимность и защита данных', i: ShieldCheck },
  { t: 'Профессионализм', d: 'Опытные врачи-наркологи и современный медицинский подход', i: Stethoscope },
  { t: 'Уважение и поддержка', d: 'Без осуждения, с пониманием и заботой', i: HeartHandshake },
  { t: 'Доступность', d: 'Помощь в удобное для вас время, круглосуточно', i: Clock },
]
const directions = ['Лечение алкогольной зависимости', 'Лечение наркотической зависимости', 'Вывод из запоя и детоксикация', 'Реабилитация и поддержка после лечения']

const licensePages = [
  {
    src: license1,
    alt: 'Лицензия на осуществление медицинской деятельности № ЛО-77-01-020270 от 18 августа 2020 г.',
    label: 'Лицензия (основной лист)',
  },
  {
    src: license2,
    alt: 'Приложение № 2 к лицензии, страница 1',
    label: 'Приложение № 2 (стр. 1)',
  },
  {
    src: license3,
    alt: 'Приложение № 2 к лицензии, страница 2',
    label: 'Приложение № 2 (стр. 2)',
  },
] as const

const activeLicenseIndex = ref<number | null>(null)

const activeLicense = computed(() => {
  const i = activeLicenseIndex.value
  if (i === null) return null
  return licensePages[i] ?? null
})

const activeLicenseNumber = computed(() => {
  const i = activeLicenseIndex.value
  return i === null ? 0 : i + 1
})

/* --- Плавный свайп --- */
const dragOffset = ref(0)
const isDragging = ref(false)

const SWIPE_MIN_DISTANCE = 50
const SWIPE_MAX_TIME = 800
const EDGE_RESISTANCE = 0.35

let touchStartX = 0
let touchStartY = 0
let touchStartTime = 0
let gesture: 'h' | 'v' | null = null

const trackStyle = computed(() => {
  const i = activeLicenseIndex.value ?? 0
  const x = -(i * 100)
  return {
    transform: `translateX(calc(${x}% + ${dragOffset.value}px))`,
    transition: isDragging.value ? 'none' : 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)',
    willChange: 'transform',
  }
})

function openLicense(index: number) {
  dragOffset.value = 0
  isDragging.value = false
  activeLicenseIndex.value = index
}

function closeLicense() {
  dragOffset.value = 0
  isDragging.value = false
  activeLicenseIndex.value = null
}

function nextLicense() {
  const i = activeLicenseIndex.value
  if (i === null || i >= licensePages.length - 1) return
  activeLicenseIndex.value = i + 1
}

function prevLicense() {
  const i = activeLicenseIndex.value
  if (i === null || i <= 0) return
  activeLicenseIndex.value = i - 1
}

function handleKeydown(e: KeyboardEvent) {
  if (activeLicenseIndex.value === null) return
  if (e.key === 'Escape') closeLicense()
  if (e.key === 'ArrowRight') nextLicense()
  if (e.key === 'ArrowLeft') prevLicense()
}

function onTouchStart(e: TouchEvent) {
  const t = e.touches[0]
  if (!t) return
  touchStartX = t.clientX
  touchStartY = t.clientY
  touchStartTime = Date.now()
  gesture = null
  isDragging.value = false
  dragOffset.value = 0
}

function onTouchMove(e: TouchEvent) {
  const t = e.touches[0]
  if (!t) return
  const dx = t.clientX - touchStartX
  const dy = t.clientY - touchStartY

  if (gesture === null) {
    if (Math.abs(dx) > 10 || Math.abs(dy) > 10) {
      gesture = Math.abs(dx) > Math.abs(dy) ? 'h' : 'v'
      if (gesture === 'h') isDragging.value = true
    }
  }

  if (gesture === 'h') {
    const i = activeLicenseIndex.value ?? 0
    const atStart = i === 0 && dx > 0
    const atEnd = i === licensePages.length - 1 && dx < 0
    dragOffset.value = atStart || atEnd ? dx * EDGE_RESISTANCE : dx
  }
}

function onTouchEnd(e: TouchEvent) {
  if (activeLicenseIndex.value === null) return
  const t = e.changedTouches[0]
  if (!t) return
  const dx = t.clientX - touchStartX
  const dy = t.clientY - touchStartY
  const dt = Date.now() - touchStartTime

  const wasHorizontal = gesture === 'h'
  const passedThreshold =
    dt < SWIPE_MAX_TIME && Math.abs(dx) >= SWIPE_MIN_DISTANCE && Math.abs(dx) > Math.abs(dy)

  isDragging.value = false

  if (wasHorizontal && passedThreshold) {
    if (dx < 0) nextLicense()
    else prevLicense()
  }

  // Плавно доводим до финальной позиции (слайд или обратно)
  dragOffset.value = 0
}

/* --- Блокировка скролла body + клавиатура --- */
watch(activeLicenseIndex, (v) => {
  if (typeof document === 'undefined') return
  document.body.style.overflow = v !== null ? 'hidden' : ''
})

onMounted(() => window.addEventListener('keydown', handleKeydown))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
  if (typeof document !== 'undefined') document.body.style.overflow = ''
})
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

  <!-- Блок лицензии -->
  <section class="glass mt-12 p-6 sm:p-8">
    <div class="flex items-start gap-4">
      <ShieldCheck class="mt-0.5 size-9 shrink-0 text-brand" />
      <div>
        <h2 class="text-2xl font-extrabold">Лицензия и документы</h2>
        <p class="mt-2 text-sm text-white/80 sm:text-base">
          Медицинская деятельность осуществляется на основании лицензии Департамента здравоохранения города Москвы
          № ЛО-77-01-020270 от 18 августа 2020 г.
        </p>
      </div>
    </div>

    <p class="mt-4 text-xs text-white/60 sm:hidden">
      Листайте вбок или нажмите на документ, чтобы увеличить
    </p>

    <div
      class="mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 sm:overflow-visible sm:pb-0"
      style="-webkit-overflow-scrolling: touch; touch-action: pan-x; scrollbar-width: thin;"
    >
      <button
        v-for="(page, idx) in licensePages"
        :key="page.src"
        type="button"
        class="group relative flex w-[78%] shrink-0 snap-center flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-3 text-left transition hover:border-brand/60 focus:outline-none focus:ring-2 focus:ring-brand sm:w-auto"
        style="touch-action: pan-x;"
        @click="openLicense(idx)"
      >
        <div class="relative overflow-hidden rounded-xl bg-white">
          <img
            :src="page.src"
            :alt="page.alt"
            class="aspect-[1/1.414] w-full object-cover object-top transition duration-300 group-hover:scale-[1.02]"
            loading="lazy"
            draggable="false"
          />
          <span
            class="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition duration-200 group-hover:bg-black/35 group-hover:opacity-100"
          >
            <span class="flex items-center gap-2 rounded-full bg-black/75 px-4 py-2 text-sm font-semibold text-white">
              <ZoomIn class="size-4" />
              Увеличить
            </span>
          </span>
        </div>
        <span class="mt-3 px-1 text-sm font-semibold text-white/90">{{ page.label }}</span>
      </button>
    </div>
  </section>

  <div class="mt-8 space-y-6">
    <CtaRow primary="Получить консультацию" secondary="Записаться на консультацию" />
    <Messengers />
  </div>

  <!-- Lightbox для просмотра лицензии -->
  <Teleport to="body">
    <div
      v-if="activeLicense"
      class="fixed inset-0 z-50 flex select-none items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      :aria-label="activeLicense.label"
      style="touch-action: none;"
      @click.self="closeLicense"
      @touchstart.passive="onTouchStart"
      @touchmove.passive="onTouchMove"
      @touchend.passive="onTouchEnd"
    >
      <button
        type="button"
        class="absolute right-4 top-4 z-10 flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-brand"
        aria-label="Закрыть"
        @click="closeLicense"
      >
        <X class="size-6" />
      </button>

      <button
        v-if="licensePages.length > 1"
        type="button"
        class="absolute left-2 z-10 flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-brand disabled:opacity-30 sm:left-6"
        aria-label="Предыдущий документ"
        :disabled="(activeLicenseIndex ?? 0) <= 0"
        @click="prevLicense"
      >
        <ChevronLeft class="size-6" />
      </button>

      <div class="flex max-h-[90vh] w-full max-w-3xl flex-col items-center" @click.stop>
        <!-- Трек со слайдами -->
        <div class="w-full overflow-hidden">
          <div class="flex" :style="trackStyle">
            <div
              v-for="page in licensePages"
              :key="page.src"
              class="flex w-full shrink-0 items-center justify-center"
            >
              <img
                :src="page.src"
                :alt="page.alt"
                class="max-h-[80vh] w-auto max-w-full rounded-lg bg-white object-contain shadow-2xl"
                draggable="false"
              />
            </div>
          </div>
        </div>

        <div class="mt-3 flex flex-col items-center gap-1 text-center text-sm text-white/90 sm:flex-row sm:gap-3">
          <span>{{ activeLicense.label }}</span>
          <span class="text-white/50">{{ activeLicenseNumber }} / {{ licensePages.length }}</span>
        </div>
        <p v-if="licensePages.length > 1" class="mt-2 text-xs text-white/50 sm:hidden">
          Свайпните влево или вправо для переключения
        </p>
      </div>

      <button
        v-if="licensePages.length > 1"
        type="button"
        class="absolute right-2 z-10 flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-brand disabled:opacity-30 sm:right-6"
        aria-label="Следующий документ"
        :disabled="(activeLicenseIndex ?? 0) >= licensePages.length - 1"
        @click="nextLicense"
      >
        <ChevronRight class="size-6" />
      </button>
    </div>
  </Teleport>
</template>