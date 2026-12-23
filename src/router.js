import { createRouter, createWebHashHistory } from 'vue-router'
import HomePage from './views/HomePage.vue'
import ServicesPage from './views/ServicesPage.vue'
import WorkPage from './views/WorkPage.vue'
import ContactPage from './views/ContactPage.vue'

const router = createRouter({
  history: createWebHashHistory(),
  scrollBehavior(to, from, savedPosition) {
    if (to.query.service) return { top: 0 }
    return savedPosition || { top: 0 }
  },
  routes: [
    { path: '/', name: 'home', component: HomePage, meta: { title: 'The Foundation' } },
    { path: '/services', name: 'services', component: ServicesPage, meta: { title: 'What We Build' } },
    { path: '/work', name: 'work', component: WorkPage, meta: { title: 'Transformations' } },
    { path: '/contact', name: 'contact', component: ContactPage, meta: { title: 'Start Your Project' } },
  ],
})

router.afterEach((to) => {
  document.title = `${to.meta.title} | Malwa Belt Renovations Ltd.`
})

export default router
