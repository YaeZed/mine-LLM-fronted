import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '../layout/MainLayout.vue'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: MainLayout, // 父级：布局
      children: [
        {
          path: '',
          name: 'home',
          component: HomeView, // 子级：首页内容
        },
      ],
    },
  ],
})

export default router
