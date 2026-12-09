<script setup lang="ts">
import { ref, computed } from 'vue'
import { Star, Send } from '@lucide/vue'
import { sendToWorker } from '@/lib/sendToWorker'

const name = ref('')
const text = ref('')
const rating = ref(5)
const website = ref('') // ловушка для ботов
const status = ref<'idle' | 'sending' | 'ok' | 'error'>('idle')
const errorMessage = ref('')

const textLength = computed(() => text.value.trim().length)

async function submit() {
    if (status.value === 'sending') return
    errorMessage.value = ''

    const trimmedName = name.value.trim()
    const trimmedText = text.value.trim()

    if (!trimmedName) {
        status.value = 'error'
        errorMessage.value = 'Укажите ваше имя.'
        return
    }
    if (trimmedText.length < 10) {
        status.value = 'error'
        errorMessage.value = 'Отзыв должен содержать минимум 10 символов.'
        return
    }
    if (trimmedText.length > 700) {
        status.value = 'error'
        errorMessage.value = 'Отзыв слишком длинный (максимум 700 символов).'
        return
    }

    status.value = 'sending'
    try {
        await sendToWorker({
            type: 'review',
            name: trimmedName,
            rating: rating.value,
            text: trimmedText,
            website: website.value
        })
        status.value = 'ok'
        name.value = text.value = ''
        rating.value = 5
    } catch {
        status.value = 'error'
        errorMessage.value = 'Не удалось отправить отзыв. Попробуйте позже.'
    }
}
</script>

<template>
    <form id="review-form" class="glass relative mx-auto mt-10 max-w-2xl space-y-4 p-6" @submit.prevent="submit">
        <h2 class="text-2xl font-extrabold">Оставить свой отзыв</h2>
        <p class="text-white/80">Расскажите о своём опыте обращения в «ГАРМОНИЯ_38». Отзыв будет опубликован после
            проверки.</p>

        <input v-model="name" required maxlength="100" placeholder="Ваше имя" autocomplete="given-name"
            class="w-full rounded-xl border border-neon/50 bg-night/70 px-4 py-3.5 outline-none focus:border-neon" />

        <div class="flex items-center gap-1" role="radiogroup" aria-label="Оценка">
            <button v-for="n in 5" :key="n" type="button" class="cursor-pointer p-1" :aria-label="`${n} из 5`"
                :aria-checked="n === rating" role="radio" @click="rating = n">
                <Star class="size-8 transition" :class="n <= rating ? 'fill-brand text-brand' : 'text-white/40'" />
            </button>
        </div>

        <textarea v-model="text" required minlength="10" maxlength="700" rows="5" placeholder="Ваш отзыв"
            class="w-full resize-y rounded-xl border border-neon/50 bg-night/70 px-4 py-3.5 outline-none focus:border-neon" />

            <p class="text-right text-xs text-white/60">{{ textLength }}/700</p>

        <input v-model="website" type="text" tabindex="-1" autocomplete="off" aria-hidden="true"
            class="absolute left-[-9999px] h-0 w-0 opacity-0" />

        <label class="flex items-start gap-3 text-sm text-white/80">
            <input type="checkbox" required class="mt-1 size-4 shrink-0 accent-brand" />
            <span>Согласен на обработку персональных данных и публикацию отзыва на сайте</span>
        </label>

        <button class="btn-red w-full disabled:opacity-60" :disabled="status === 'sending'">
            <Send class="size-5 shrink-0" />{{ status === 'sending' ? 'Отправляем…' : 'Отправить отзыв' }}
        </button>

        <p v-if="status === 'ok'" class="rounded-xl bg-green-500/20 p-3 text-sm font-semibold" role="status">Спасибо!
            Ваш отзыв отправлен на проверку.</p>
        <p v-if="status === 'error'" class="rounded-xl bg-brand/20 p-3 text-sm font-semibold" role="alert">{{ errorMessage }}</p>
    </form>
</template>