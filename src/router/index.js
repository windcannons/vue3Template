import { createRouter, createWebHistory } from 'vue-router'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import { routeLoading } from '@/plugins/loading'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      // 布局承载 Header / Footer，页面作为子路由渲染
      component: DefaultLayout,
      children: [
        {
          path: '',
          name: 'index',
          component: () => import('../views/IndexView.vue')
        },
        {
          path: 'details',
          name: 'details',
          component: () => import('../views/DetailsView.vue')
        },
        {
          path: 'components',
          name: 'components',
          component: () => import('../views/ComponentsView.vue')
        },
        {
          path: 'source',
          name: 'source',
          component: () => import('../views/SourceView.vue')
        }
      ]
    },
    {
      path: '/:catchAll(.*)', // 匹配所有路径
      redirect: '/' // 重定向到首页
    }
  ],
  // 切换路由时回到页面顶部
  scrollBehavior: () => ({ top: 0 })
})

router.beforeEach(() => {
  routeLoading.value = true
})

router.afterEach(() => {
  routeLoading.value = false
})

router.onError(() => {
  routeLoading.value = false
})

export default router
