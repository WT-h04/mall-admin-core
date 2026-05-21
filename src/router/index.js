import { createRouter, createWebHistory } from 'vue-router'
import { getToken } from '../utils/storage'

const Layout = () => import('../layout/index.vue')

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/login/index.vue')
  },
  {
    path: '/',
    component: Layout,
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('../views/dashboard/index.vue')
      },
      {
        path: 'user',
        name: 'User',
        component: () => import('../views/user/index.vue')
      },
      {
        path: 'role',
        name: 'Role',
        component: () => import('../views/role/index.vue')
      },
      {
        path: 'category',
        name: 'Category',
        component: () => import('../views/category/index.vue')
      },
      {
        path: 'product',
        name: 'Product',
        component: () => import('../views/product/index.vue')
      },
      {
        path: 'order',
        name: 'Order',
        component: () => import('../views/order/index.vue')
      },
      {
        path: 'statistics',
        name: 'Statistics',
        component: () => import('../views/statistics/index.vue')
      }
    ]
  },
  {
    path: '/404',
    name: 'NotFound',
    component: () => import('../views/error/404.vue')
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/404'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const token = getToken()

  if (to.path === '/login') {
    if (token) {
      next('/dashboard')
      return
    }
    next()
    return
  }

  if (!token) {
    next('/login')
    return
  }

  next()
})

export default router
