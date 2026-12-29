<<<<<<< HEAD
// src/router.ts
import { createRouter, createWebHistory } from 'vue-router'
=======
import type { RouteRecordRaw, RouterScrollBehavior } from 'vue-router'
>>>>>>> c10845ff886f0f914ce9782298ffafbca86e42ab

const page = (
  name: string,
  path: string,
  loader: () => Promise<unknown>,
  title: string,
<<<<<<< HEAD
  description: string,
) => ({
  name,
  path,
  component: loader as never,
  meta: { title, description },
})

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    page(
      'home',
      '/',
      () => import('./views/HomeView.vue'),
      'Наркологическая служба в Иркутске — круглосуточно, анонимно | ГАРМОНИЯ_38',
      'Наркологическая помощь в Иркутске 24/7: выезд нарколога на дом, вывод из запоя, детоксикация. Анонимно, без осуждения. Имеются противопоказания. Необходима консультация специалиста.',
    ),
    page(
      'home-visit',
      '/home-visit',
      () => import('./views/HomeVisitView.vue'),
      'Вызов нарколога на дом в Иркутске — круглосуточно | ГАРМОНИЯ_38',
      'Врач-нарколог приедет на дом за 30 минут: вывод из запоя, снятие интоксикации, детоксикация. Круглосуточно, анонимно, Иркутск и Иркутский район. Имеются противопоказания. Необходима консультация специалиста.',
    ),
    page(
      'services',
      '/services',
      () => import('./views/ServicesView.vue'),
      'Услуги нарколога в Иркутске: вывод из запоя, детоксикация — цены | ГАРМОНИЯ_38',
      'Вывод из запоя, лечение зависимости, купирование абстинентного синдрома, детоксикация. Цены от 5 000 ₽, стоимость назовёт врач до начала лечения. Имеются противопоказания. Необходима консультация специалиста.',
    ),
    page(
      'privacy',
      '/privacy',
      () => import('./views/PrivacyView.vue'),
      'Анонимная наркологическая помощь в Иркутске — конфиденциально | ГАРМОНИЯ_38',
      'Обращение без разглашения личных данных: защищённые каналы связи, врачебная тайна, данные не передаются третьим лицам. Имеются противопоказания. Необходима консультация специалиста.',
    ),
    page(
      'contacts',
      '/contacts',
      () => import('./views/ContactsView.vue'),
      'Контакты наркологической службы ГАРМОНИЯ_38 — Иркутск, 24/7',
      'Круглосуточный телефон, заявка на выезд врача на дом, консультация нарколога. Иркутск и Иркутский район. Имеются противопоказания. Необходима консультация специалиста.',
    ),
    page(
      'reviews',
      '/reviews',
      () => import('./views/ReviewsView.vue'),
      'Отзывы о наркологической службе ГАРМОНИЯ_38 — Иркутск',
      'Впечатления пациентов и их близких о работе службы: скорость выезда, внимание врачей, конфиденциальность. Имеются противопоказания. Необходима консультация специалиста.',
    ),
    page(
      'about',
      '/about',
      () => import('./views/AboutView.vue'),
      'Наркологическая служба ГАРМОНИЯ_38 — о клинике, лицензия',
      'Комплексная наркологическая помощь в Иркутске: лечение алкогольной и наркотической зависимости, реабилитация. Лицензия и реквизиты на сайте. Имеются противопоказания. Необходима консультация специалиста.',
    ),
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior: (to) => (to.hash ? { el: to.hash, behavior: 'smooth', top: 90 } : { top: 0 }),
})

// Универсальная функция обновления meta-тегов
function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

router.afterEach((to) => {
  const title = to.meta.title as string | undefined
  const description = to.meta.description as string | undefined
  const fullTitle = title ? `${title} — ГАРМОНИЯ_38` : 'ГАРМОНИЯ_38'

  document.title = fullTitle
  if (description) {
    setMeta('name', 'description', description)
    // Дублируем в Open Graph — полезно для соцсетей и мессенджеров
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:locale', 'ru_RU')
  }
})
=======
): RouteRecordRaw => ({
  name,
  path,
  component: loader as never,
  meta: { title },
})

export const routes: RouteRecordRaw[] = [
  page('home', '/', () => import('./views/HomeView.vue'), 'Наркологическая служба в Иркутске'),
  page('home-visit', '/home-visit', () => import('./views/HomeVisitView.vue'), 'Выезд врача на дом'),
  page('services', '/services', () => import('./views/ServicesView.vue'), 'Услуги и цены'),
  page('privacy', '/privacy', () => import('./views/PrivacyView.vue'), 'Конфиденциальность'),
  page('contacts', '/contacts', () => import('./views/ContactsView.vue'), 'Контакты'),
  page('reviews', '/reviews', () => import('./views/ReviewsView.vue'), 'Отзывы'),
  page('about', '/about', () => import('./views/AboutView.vue'), 'О нас'),
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

export const scrollBehavior: RouterScrollBehavior = (to) =>
  to.hash ? { el: to.hash, behavior: 'smooth', top: 90 } : { top: 0 }
>>>>>>> c10845ff886f0f914ce9782298ffafbca86e42ab
