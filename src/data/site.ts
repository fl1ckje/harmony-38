import type { Component } from 'vue'
import {
  Home, Info, ClipboardList, Car, ShieldCheck, Star, Phone,
  Wine, Pill, Droplets, Stethoscope, BriefcaseMedical, HeartHandshake,
} from '@lucide/vue'
import type { ServiceId } from './serviceDetails'

export const site = {
  name: 'ГАРМОНИЯ_38',
  phone: '+7 (999) 686-93-33',
  phoneHref: 'tel:+79996869333',
  region: 'Иркутск',
  links: {
    telegram: 'https://t.me/Soleny_09',
    whatsapp: 'https://wa.me/message/VD5H3MY2WGQ7L1',
    vk: 'https://vk.ru/garmonia_38',
    max: 'https://max.ru/',
  },
}

export const nav: { to: string; label: string; icon: Component }[] = [
  { to: '/', label: 'Главная', icon: Home },
  { to: '/home-visit', label: 'Выезд врача на дом', icon: Car },
  { to: '/services', label: 'Услуги и цены', icon: ClipboardList },
  { to: '/privacy', label: 'Конфиденциальность', icon: ShieldCheck },
  { to: '/contacts', label: 'Контакты', icon: Phone },
  { to: '/reviews', label: 'Отзывы', icon: Star },
  { to: '/about', label: 'О нас', icon: Info },
]

export const services: { id: ServiceId | 'home-visit'; title: string; text: string; icon: Component }[] = [
  { id: 'detox', title: 'Вывод из запоя', text: 'Детоксикация и восстановление', icon: Droplets },
  { id: 'home-visit', title: 'Выезд врача на дом', text: 'По Иркутску', icon: Home },
  { id: 'treatment', title: 'Лечение зависимости', text: 'Комплексная медицинская помощь', icon: ShieldCheck },
  { id: 'consultation', title: 'Консультация нарколога', text: 'Подбор индивидуальной программы', icon: Stethoscope },
]

export const situations: { title: string; text: string; icon: Component }[] = [
  { title: 'Вывод из запоя', text: 'Снятие алкогольной интоксикации, стабилизация состояния', icon: Wine },
  { title: 'Снятие наркотической интоксикации', text: 'Медицинская помощь при остром отравлении и абстиненции', icon: Pill },
  { title: 'Купирование абстинентного синдрома', text: 'Облегчение тяжёлого состояния (ломки)', icon: HeartHandshake },
  { title: 'Детоксикация организма', text: 'Очищение, восстановление и поддержка жизненно важных функций', icon: BriefcaseMedical },
]

export const legal = {
  entity: 'ООО «РМА»',
  entityFull: 'Общество с ограниченной ответственностью «РМА»',
  ogrn: '1137746775870',
  inn: '7709935568',
  license: {
    number: 'ЛО-77-01-020270',
    date: '18.08.2020',
    authority: 'Департамент здравоохранения города Москвы',
  },
  legalAddress: '117485, г. Москва, ул. Профсоюзная, д. 100А',
  officeAddress: 'г. Иркутск, ул. Ядренцева, 90',
} as const