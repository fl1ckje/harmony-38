<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { X } from '@lucide/vue'
import { serviceDetails } from '@/data/serviceDetails'
import { services } from '@/data/site'
import { activeService, closeService } from '@/composables/useServiceModal'

const dialog = ref<HTMLDialogElement>()
const route = useRoute()

const detail = computed(() => (activeService.value ? serviceDetails[activeService.value] : null))
const icon = computed(() => services.find((s) => s.id === activeService.value)?.icon)

watch(activeService, (id) => {
    const el = dialog.value
    if (!el) return
    document.body.style.overflow = id ? 'hidden' : ''
    if (id && !el.open) el.showModal()
    else if (!id && el.open) el.close()
})

watch(() => route.fullPath, closeService)
</script>

<template>
    <dialog ref="dialog" aria-labelledby="service-modal-title"
        class="m-auto max-h-[85dvh] w-[calc(100%-1.5rem)] max-w-2xl flex-col overflow-hidden overscroll-contain rounded-2xl border border-neon/60 bg-night p-0 text-white shadow-[0_0_40px_rgba(45,140,255,.35)] open:flex backdrop:bg-black/70 backdrop:backdrop-blur-sm"
        @click.self="closeService" @close="closeService">
        <template v-if="detail">
            <header class="flex shrink-0 items-center gap-4 border-b border-neon/30 p-5 sm:p-6">
                <component :is="icon" v-if="icon" class="size-9 shrink-0 text-brand sm:size-10" />
                <h2 id="service-modal-title"
                    class="min-w-0 flex-1 text-xl leading-tight font-extrabold wrap-break-word sm:text-2xl">{{
                    detail.title }}</h2>
                <button type="button"
                    class="shrink-0 cursor-pointer rounded-xl border border-neon/60 p-2 transition hover:bg-neon/20"
                    aria-label="Закрыть" @click="closeService">
                    <X class="size-6" />
                </button>
            </header>

            <div :key="activeService ?? ''" class="min-h-0 space-y-6 overflow-y-auto overscroll-contain p-5 sm:p-6">
                <p class="tag-red w-full text-sm font-bold sm:text-base">{{ detail.subtitle }}</p>

                <p v-for="p in detail.intro" :key="p" class="leading-relaxed text-white/90">{{ p }}</p>

                <section v-for="l in detail.lists" :key="l.title" class="glass p-5">
                    <h3 class="text-lg font-extrabold">{{ l.title }}</h3>
                    <ul class="mt-4 space-y-3">
                        <li v-for="item in l.items" :key="item" class="flex items-start gap-3">
                            <span
                                class="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand text-sm font-bold">✓</span>
                            <span class="text-white/90">{{ item }}</span>
                        </li>
                    </ul>
                </section>

                <section v-for="b in detail.blocks" :key="b.title" class="accent-line">
                    <h3 class="text-lg font-bold">{{ b.title }}</h3>
                    <p class="mt-1 leading-relaxed text-white/90">{{ b.text }}</p>
                </section>

                <div class="glass space-y-2 p-5">
                    <p v-for="c in detail.closing" :key="c.text"
                        :class="c.strong ? 'text-lg font-extrabold' : 'text-white/90'">{{ c.text }}</p>
                </div>
            </div>
        </template>
    </dialog>
</template>