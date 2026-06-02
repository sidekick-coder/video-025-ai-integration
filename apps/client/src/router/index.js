import GameList from '@/pages/GameList.vue'
import GameSingle from '@/pages/GameSingle.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: GameList
    },
    {
      path: '/games/:id',
      component: GameSingle
    },
  ],
})

export default router
