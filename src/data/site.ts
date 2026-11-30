import type { Component } from 'vue'
import {
  Home, Info, ClipboardList, Car, ShieldCheck, Star, Phone,
  Wine, Pill, Droplets, Stethoscope, BriefcaseMedical, HeartHandshake,
} from '@lucide/vue'

export const site = {
  name: 'ГАРМОНИЯ_38',
  phone: '+7 (914) 956-42-22',
  phoneHref: 'tel:+79149564222',
  region: 'Иркутск',
  // TODO: замените на реальные ссылки
  links: {
    telegram: 'https://t.me/',
    whatsapp: 'https://wa.me/79149564222',
    vk: 'https://vk.com/',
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
  // { to: '/faq', label: 'Вопросы и ответы', icon: CircleHelp },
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
