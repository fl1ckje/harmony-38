import { ref } from 'vue'
import type { ServiceId } from '@/data/serviceDetails'

export const activeService = ref<ServiceId | null>(null)
export const openService = (id: ServiceId) => (activeService.value = id)
export const closeService = () => (activeService.value = null)