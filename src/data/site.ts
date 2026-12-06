import type { Component } from 'vue'
import {
  Home, Info, ClipboardList, Car, ShieldCheck, Star, Phone,
  Wine, Pill, Droplets, Stethoscope, BriefcaseMedical, HeartHandshake,
} from '@lucide/vue'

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

export const services: { title: string; text: string; icon: Component }[] = [
  { title: 'Вывод из запоя', text: 'Детоксикация и восстановление', icon: Droplets },
  { title: 'Выезд врача на дом', text: 'По Иркутску', icon: Home },
  { title: 'Лечение зависимости', text: 'Комплексная медицинская помощь', icon: ShieldCheck },
  { title: 'Консультация нарколога', text: 'Подбор индивидуальной программы', icon: Stethoscope },
]

export const situations: { title: string; text: string; icon: Component }[] = [
  { title: 'Вывод из запоя', text: 'Снятие алкогольной интоксикации, стабилизация состояния', icon: Wine },
  { title: 'Снятие наркотической интоксикации', text: 'Медицинская помощь при остром отравлении и абстиненции', icon: Pill },
  { title: 'Купирование абстинентного синдрома', text: 'Облегчение тяжёлого состояния (ломки)', icon: HeartHandshake },
  { title: 'Детоксикация организма', text: 'Очищение, восстановление и поддержка жизненно важных функций', icon: BriefcaseMedical },
]
