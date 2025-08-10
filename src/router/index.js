import { createRouter, createWebHistory } from 'vue-router'
import CounterOption from '@/views/CounterOption.vue'
import CounterSetUp from '@/views/CounterSetUp.vue'
import CounterScriptSetUp from '@/views/CounterScriptSetUp.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'option',
      component: CounterOption,
    },
    {
      path: '/setup',
      name: 'setup',
      component: CounterSetUp,
    },
    {
      path: '/scriptsetup',
      name: 'scriptsetup',
      component: CounterScriptSetUp,
    },
  ],
})

export default router
