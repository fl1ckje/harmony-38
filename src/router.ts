import { createRouter, createWebHistory } from 'vue-router'

const page = (name: string, path: string, loader: () => Promise<unknown>, title: string) =>
  ({ name, path, component: loader as never, meta: { title } })

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    page('home', '/', () => import('./views/HomeView.vue'), 'Наркологическая служба в Иркутске'),
    page('home-visit', '/home-visit', () => import('./views/HomeVisitView.vue'), 'Выезд врача на дом'),
    page('services', '/services', () => import('./views/ServicesView.vue'), 'Услуги и цены'),
    page('privacy', '/privacy', () => import('./views/PrivacyView.vue'), 'Конфиденциальность'),
    page('contacts', '/contacts', () => import('./views/ContactsView.vue'), 'Контакты'),
    page('reviews', '/reviews', () => import('./views/ReviewsView.vue'), 'Отзывы'),
    page('about', '/about', () => import('./views/AboutView.vue'), 'О нас'),
    // page('faq', '/faq', () => import('./views/FaqView.vue'), 'Вопросы и ответы'),
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior: (to) => (to.hash ? { el: to.hash, behavior: 'smooth', top: 90 } : { top: 0 }),
})

router.afterEach((to) => {
  document.title = `${to.meta.title as string} — ГАРМОНИЯ_38`
})
