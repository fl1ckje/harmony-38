<script setup lang="ts">
import { Lock, EyeOff, FileUser, Stethoscope, UsersRound, HeartHandshake, Check } from '@lucide/vue'
import PageHero from '@/components/PageHero.vue'
import CtaRow from '@/components/CtaRow.vue'
import Messengers from '@/components/Messengers.vue'

const meaning = [
  { i: EyeOff, t: 'Анонимное обращение', d: 'Вы можете получить помощь без разглашения личных данных' },
  { i: FileUser, t: 'Защита информации', d: 'Ваши данные не передаются третьим лицам' },
  { i: Stethoscope, t: 'Медицинская тайна', d: 'Соблюдаем все нормы законодательства РФ' },
  { i: UsersRound, t: 'Без огласки', d: 'Информация о вашем обращении не попадёт к близким, на работу или в другие службы' },
]
const how = ['Работаем по стандартам медицинской этики', 'Используем защищённые каналы связи', 'Доступ к информации имеют только лечащие специалисты', 'Храним медицинские данные в соответствии с законом']
</script>

<template>
  <PageHero title="Конфиденциальность" tagline="Ваша безопасность и доверие — наш приоритет" :icon="Lock">
    <p class="accent-line">В «ГАРМОНИЯ_38» мы обеспечиваем полную конфиденциальность при обращении за медицинской помощью
      по вопросам алкогольной и наркотической зависимости.</p>
    <p>Контактные данные используются только для связи с вами и обработки обращения.</p>
  </PageHero>

  <h2 class="mt-12 text-center text-3xl font-extrabold">Что это значит для вас?</h2>
  <div class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    <div v-for="m in meaning" :key="m.t" class="glass p-5 text-center">
      <component :is="m.i" class="mx-auto size-10" />
      <h3 class="mt-3 font-bold">{{ m.t }}</h3>
      <p class="mt-1 text-sm text-white/80">{{ m.d }}</p>
    </div>
  </div>

  <section class="glass mt-10 p-6">
    <h2 class="text-2xl font-extrabold">Как мы обеспечиваем конфиденциальность?</h2>
    <ul class="mt-4 space-y-3">
      <li v-for="h in how" :key="h" class="flex items-start gap-3">
        <span class="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand">
          <Check class="size-4" stroke-width="3" />
        </span>
        <span class="min-w-0 text-white/90">{{ h }}</span>
      </li>
    </ul>
  </section>

  <p class="glass mt-6 flex items-center gap-4 p-5">
    <HeartHandshake class="size-10 shrink-0 text-brand" />
    <span class="min-w-0 leading-relaxed">
      <b>Вы можете быть уверены:</b> ваше обращение в «ГАРМОНИЯ_38» останется строго
      <span
        class="relative isolate font-semibold text-white not-italic before:absolute before:-inset-x-1 before:-inset-y-0.5 before:-z-10 before:rounded-xl before:bg-linear-to-r before:from-brand/90 before:to-brand/30 before:shadow-[0_0_16px_rgba(229,23,43,.45)]">конфиденциальным.</span>
    </span>
  </p>
  <div class="mt-8 space-y-6">
    <CtaRow primary="Получить консультацию" />
    <Messengers />
  </div>
</template>
