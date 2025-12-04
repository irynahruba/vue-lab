import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/HomeView.vue')
  },
  {
    path: '/contact',
    name: 'Contact',
    component: () => import('@/views/ContactView.vue')
  },
  {
    path: '/dating',
    name: 'DatingApp',
    component: () => import('@/components/DatingApp.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
