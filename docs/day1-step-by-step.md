# mall-admin-core Day 1 手把手实操

## 1. 今天的目标

今天只做一件事：

把 `mall-admin-core` 从 Vite 初始模板，改造成一个有后台骨架的项目起点。

今天做完以后，你应该得到这些结果：

- 项目能正常启动
- 页面不再是 Vite 默认页
- 已接入 `Vue Router`
- 已接入 `Pinia`
- 已接入 `Element Plus`
- 已有后台 Layout 壳子
- 已有基础路由页面
- 左侧菜单可以切换页面

今天先不追求：

- 真正登录接口
- 完整权限系统
- 复杂表格 CRUD
- 图表

今天本质上是在搭“房子骨架”。

---

## 2. 今天参考 RuoYi 的什么

先记住 4 个参考点，不用抄全：

### 2.1 参考 `src/main.js`

RuoYi 的重点不是它注册了多少东西，而是顺序很清楚：

1. 创建 app
2. 注册路由
3. 注册 store
4. 注册 UI 组件库
5. 挂载 app

你今天就学这个顺序。

### 2.2 参考 `src/App.vue`

RuoYi 的 `App.vue` 很简单，核心就是：

```vue
<template>
  <router-view />
</template>
```

也就是说：

- `App.vue` 只做应用入口
- 页面展示交给路由

### 2.3 参考 `src/layout/index.vue`

RuoYi 的后台骨架思想是：

- 左侧菜单
- 顶部导航
- 主内容区

你今天就先搭一个最小版，不做它那么复杂。

### 2.4 参考 `src/views/system/post/index.vue`

这个页面的价值在于告诉你标准后台 CRUD 页通常长什么样：

- 搜索区
- 按钮区
- 表格区
- 分页区
- 弹窗表单

今天还不用真的把 CRUD 做完，但你要先把页面目录和路线搭好。

---

## 3. 今天要创建的目录

你先把 `src` 目录整理成这样：

```text
src
├─ assets
├─ layout
│  ├─ components
│  │  ├─ AppMain.vue
│  │  ├─ HeaderBar.vue
│  │  └─ Sidebar.vue
│  └─ index.vue
├─ router
│  └─ index.js
├─ store
│  ├─ index.js
│  └─ modules
│     ├─ app.js
│     └─ user.js
├─ utils
│  └─ storage.js
├─ views
│  ├─ category
│  │  └─ index.vue
│  ├─ dashboard
│  │  └─ index.vue
│  ├─ error
│  │  └─ 404.vue
│  ├─ login
│  │  └─ index.vue
│  ├─ order
│  │  └─ index.vue
│  └─ product
│     └─ index.vue
├─ App.vue
├─ main.js
└─ style.css
```

---

## 4. 今天的操作顺序

严格按这个顺序做，不要跳：

1. 改 `src/main.js`
2. 改 `src/App.vue`
3. 建 `router`
4. 建 `store`
5. 建 `utils/storage.js`
6. 建 `layout`
7. 建 `views`
8. 改 `src/style.css`
9. 启动项目检查效果

---

## 5. 第一步：修改 `src/main.js`

### 5.1 你要做什么

把现在这个文件替换掉。

### 5.2 文件路径

`src/main.js`

### 5.3 放入下面代码

```js
import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import App from './App.vue'
import router from './router'
import pinia from './store'
import './style.css'

const app = createApp(App)

app.use(pinia)
app.use(router)
app.use(ElementPlus)

app.mount('#app')
```

### 5.4 这里学到什么

这一步就是在参考 RuoYi 的 `main.js`：

- 先 `createApp`
- 再 `use(store)`
- 再 `use(router)`
- 再 `use(ElementPlus)`
- 最后 `mount`

---

## 6. 第二步：修改 `src/App.vue`

### 6.1 你要做什么

把 `App.vue` 改成只负责承接路由。

### 6.2 文件路径

`src/App.vue`

### 6.3 放入下面代码

```vue
<template>
  <router-view />
</template>
```

### 6.4 这里学到什么

这一步直接参考 RuoYi 的入口思想：

- `App.vue` 不承担业务页面
- 页面显示交给路由

---

## 7. 第三步：创建路由文件

### 7.1 新建文件

`src/router/index.js`

### 7.2 放入下面代码

```js
import { createRouter, createWebHistory } from 'vue-router'
import { getToken } from '../utils/storage'

const Layout = () => import('../layout/index.vue')

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/login/index.vue'),
    meta: {
      title: '登录'
    }
  },
  {
    path: '/',
    component: Layout,
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('../views/dashboard/index.vue'),
        meta: {
          title: '首页',
          icon: 'House'
        }
      },
      {
        path: 'category',
        name: 'Category',
        component: () => import('../views/category/index.vue'),
        meta: {
          title: '商品分类',
          icon: 'Menu'
        }
      },
      {
        path: 'product',
        name: 'Product',
        component: () => import('../views/product/index.vue'),
        meta: {
          title: '商品管理',
          icon: 'Goods'
        }
      },
      {
        path: 'order',
        name: 'Order',
        component: () => import('../views/order/index.vue'),
        meta: {
          title: '订单管理',
          icon: 'Tickets'
        }
      }
    ]
  },
  {
    path: '/404',
    name: 'NotFound',
    component: () => import('../views/error/404.vue'),
    meta: {
      title: '404'
    }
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
```

### 7.3 这里学到什么

你已经开始做后台项目最重要的一件事：

先定页面，再定路由。

这里的路由结构就是你第一版的页面结构：

```text
/login
/dashboard
/category
/product
/order
/404
```

---

## 8. 第四步：创建 store 入口

### 8.1 新建文件

`src/store/index.js`

### 8.2 放入下面代码

```js
import { createPinia } from 'pinia'

const pinia = createPinia()

export default pinia
```

### 8.3 这里学到什么

RuoYi 用的是 Vuex/Pinia 风格的全局状态思想，你这里先从最小 Pinia 入口开始。

---

## 9. 第五步：创建 `app` store

### 9.1 新建文件

`src/store/modules/app.js`

### 9.2 放入下面代码

```js
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore('app', () => {
  const sidebarCollapsed = ref(false)

  function toggleSidebar() {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }

  return {
    sidebarCollapsed,
    toggleSidebar
  }
})
```

### 9.3 这里学到什么

这个 store 只管后台外壳状态，比如：

- 左侧菜单展开 / 收起

---

## 10. 第六步：创建 `user` store

### 10.1 新建文件

`src/store/modules/user.js`

### 10.2 放入下面代码

```js
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { clearAuth, getToken, setToken, setUserInfo, getUserInfo } from '../../utils/storage'

export const useUserStore = defineStore('user', () => {
  const token = ref(getToken() || '')
  const userInfo = ref(getUserInfo() || { name: 'admin' })

  const isLogin = computed(() => !!token.value)

  function login(form) {
    token.value = 'mall-admin-token'
    userInfo.value = {
      name: form.username || 'admin'
    }

    setToken(token.value)
    setUserInfo(userInfo.value)
  }

  function logout() {
    token.value = ''
    userInfo.value = { name: '' }
    clearAuth()
  }

  return {
    token,
    userInfo,
    isLogin,
    login,
    logout
  }
})
```

### 10.3 这里学到什么

第一版登录先不用接后端。

你现在做的是：

- 让项目先有登录态
- 后面再把假登录替换成真接口

---

## 11. 第七步：创建本地存储工具

### 11.1 新建文件

`src/utils/storage.js`

### 11.2 放入下面代码

```js
const TOKEN_KEY = 'mall-admin-token'
const USER_INFO_KEY = 'mall-admin-user'

export function getToken() {
  return localStorage.getItem(TOKEN_KEY) || ''
}

export function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token)
}

export function getUserInfo() {
  const value = localStorage.getItem(USER_INFO_KEY)
  return value ? JSON.parse(value) : null
}

export function setUserInfo(userInfo) {
  localStorage.setItem(USER_INFO_KEY, JSON.stringify(userInfo))
}

export function clearAuth() {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_INFO_KEY)
}
```

### 11.3 这里学到什么

这是第一版最简单的登录态方案：

- `token` 放本地
- 用户信息放本地
- 路由守卫读取本地状态

---

## 12. 第八步：创建后台 Layout 主文件

### 12.1 新建文件

`src/layout/index.vue`

### 12.2 放入下面代码

```vue
<template>
  <div class="layout">
    <Sidebar />

    <div class="layout__right">
      <HeaderBar />
      <AppMain />
    </div>
  </div>
</template>

<script setup>
import Sidebar from './components/Sidebar.vue'
import HeaderBar from './components/HeaderBar.vue'
import AppMain from './components/AppMain.vue'
</script>

<style scoped>
.layout {
  display: flex;
  min-height: 100vh;
  background: #f5f7fb;
}

.layout__right {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}
</style>
```

### 12.3 这里学到什么

这一步就是借 RuoYi 的后台壳子结构，但先做轻量版：

- 左边 `Sidebar`
- 上面 `HeaderBar`
- 中间 `AppMain`

---

## 13. 第九步：创建 `AppMain.vue`

### 13.1 新建文件

`src/layout/components/AppMain.vue`

### 13.2 放入下面代码

```vue
<template>
  <main class="app-main">
    <router-view />
  </main>
</template>

<style scoped>
.app-main {
  flex: 1;
  padding: 20px;
}
</style>
```

### 13.3 这里学到什么

`Layout` 是外壳，真正的业务页面还是通过 `<router-view />` 渲染。

---

## 14. 第十步：创建 `Sidebar.vue`

### 14.1 新建文件

`src/layout/components/Sidebar.vue`

### 14.2 放入下面代码

```vue
<template>
  <aside :class="['sidebar', { 'sidebar--collapsed': appStore.sidebarCollapsed }]">
    <div class="sidebar__logo">Mall Admin</div>

    <el-menu
      :default-active="route.path"
      class="sidebar__menu"
      router
      :collapse="appStore.sidebarCollapsed"
    >
      <el-menu-item index="/dashboard">
        <el-icon><House /></el-icon>
        <span>首页</span>
      </el-menu-item>

      <el-menu-item index="/category">
        <el-icon><Menu /></el-icon>
        <span>商品分类</span>
      </el-menu-item>

      <el-menu-item index="/product">
        <el-icon><Goods /></el-icon>
        <span>商品管理</span>
      </el-menu-item>

      <el-menu-item index="/order">
        <el-icon><Tickets /></el-icon>
        <span>订单管理</span>
      </el-menu-item>
    </el-menu>
  </aside>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { useAppStore } from '../../store/modules/app'
import { House, Menu, Goods, Tickets } from '@element-plus/icons-vue'

const route = useRoute()
const appStore = useAppStore()
</script>

<style scoped>
.sidebar {
  width: 220px;
  background: #16324f;
  color: #fff;
  transition: width 0.2s ease;
}

.sidebar--collapsed {
  width: 64px;
}

.sidebar__logo {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 700;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.sidebar__menu {
  border-right: none;
}

:deep(.el-menu) {
  background: #16324f;
}

:deep(.el-menu-item) {
  color: rgba(255, 255, 255, 0.88);
}

:deep(.el-menu-item:hover) {
  background: #21486f;
}

:deep(.el-menu-item.is-active) {
  background: #2f6ea5;
  color: #fff;
}
</style>
```

### 14.3 这里学到什么

这一步就是最小版后台左侧菜单。

你会发现后台项目的“框架感”一下就出来了。

---

## 15. 第十一步：创建 `HeaderBar.vue`

### 15.1 新建文件

`src/layout/components/HeaderBar.vue`

### 15.2 放入下面代码

```vue
<template>
  <header class="header-bar">
    <div class="header-bar__left">
      <el-button text @click="appStore.toggleSidebar()">菜单</el-button>
      <span class="header-bar__title">{{ currentTitle }}</span>
    </div>

    <div class="header-bar__right">
      <span class="header-bar__user">{{ userStore.userInfo.name || 'admin' }}</span>
      <el-button text @click="handleLogout">退出登录</el-button>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAppStore } from '../../store/modules/app'
import { useUserStore } from '../../store/modules/user'

const route = useRoute()
const router = useRouter()
const appStore = useAppStore()
const userStore = useUserStore()

const currentTitle = computed(() => route.meta.title || '后台首页')

function handleLogout() {
  userStore.logout()
  router.push('/login')
}
</script>

<style scoped>
.header-bar {
  height: 60px;
  padding: 0 20px;
  background: #fff;
  border-bottom: 1px solid #e8edf3;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.header-bar__left,
.header-bar__right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.header-bar__title {
  font-size: 16px;
  font-weight: 600;
  color: #1f2d3d;
}

.header-bar__user {
  color: #4b5563;
}
</style>
```

### 15.3 这里学到什么

顶部栏通常承担这几个职责：

- 菜单折叠
- 页面标题
- 用户信息
- 退出登录

---

## 16. 第十二步：创建登录页

### 16.1 新建文件

`src/views/login/index.vue`

### 16.2 放入下面代码

```vue
<template>
  <div class="login-page">
    <div class="login-card">
      <h2 class="login-title">Mall Admin Core</h2>
      <p class="login-subtitle">商城后台第一版</p>

      <el-form :model="form" label-position="top">
        <el-form-item label="用户名">
          <el-input v-model="form.username" placeholder="请输入用户名" />
        </el-form-item>

        <el-form-item label="密码">
          <el-input v-model="form.password" type="password" placeholder="请输入密码" show-password />
        </el-form-item>

        <el-button type="primary" class="login-button" @click="handleLogin">
          登录
        </el-button>
      </el-form>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useUserStore } from '../../store/modules/user'

const router = useRouter()
const userStore = useUserStore()

const form = reactive({
  username: 'admin',
  password: '123456'
})

function handleLogin() {
  if (!form.username || !form.password) {
    ElMessage.warning('请输入用户名和密码')
    return
  }

  userStore.login(form)
  ElMessage.success('登录成功')
  router.push('/dashboard')
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #17324d 0%, #255784 100%);
}

.login-card {
  width: 420px;
  padding: 36px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.96);
  box-shadow: 0 18px 50px rgba(15, 23, 42, 0.18);
}

.login-title {
  margin: 0 0 8px;
  text-align: center;
  color: #1f2937;
}

.login-subtitle {
  margin: 0 0 24px;
  text-align: center;
  color: #6b7280;
}

.login-button {
  width: 100%;
  margin-top: 8px;
}
</style>
```

### 16.3 这里学到什么

第一版登录页不用复杂，先做到：

- 能输入
- 能登录
- 能跳转

---

## 17. 第十三步：创建首页

### 17.1 新建文件

`src/views/dashboard/index.vue`

### 17.2 放入下面代码

```vue
<template>
  <div class="page">
    <div class="page-header">
      <h2>后台首页</h2>
      <p>这里后面会放统计卡片和图表。</p>
    </div>

    <el-row :gutter="20">
      <el-col :span="6">
        <el-card>
          <div class="stat-card">
            <span class="stat-label">今日订单</span>
            <strong>128</strong>
          </div>
        </el-card>
      </el-col>

      <el-col :span="6">
        <el-card>
          <div class="stat-card">
            <span class="stat-label">今日销售额</span>
            <strong>5680</strong>
          </div>
        </el-card>
      </el-col>

      <el-col :span="6">
        <el-card>
          <div class="stat-card">
            <span class="stat-label">商品总数</span>
            <strong>86</strong>
          </div>
        </el-card>
      </el-col>

      <el-col :span="6">
        <el-card>
          <div class="stat-card">
            <span class="stat-label">待发货</span>
            <strong>23</strong>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<style scoped>
.page-header {
  margin-bottom: 20px;
}

.page-header h2 {
  margin: 0 0 8px;
}

.page-header p {
  margin: 0;
  color: #6b7280;
}

.stat-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.stat-label {
  color: #6b7280;
}

.stat-card strong {
  font-size: 28px;
  color: #111827;
}
</style>
```

---

## 18. 第十四步：创建分类页

### 18.1 新建文件

`src/views/category/index.vue`

### 18.2 放入下面代码

```vue
<template>
  <div class="page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>商品分类管理</span>
        </div>
      </template>

      <p>Day 2 开始在这里做分类管理 CRUD。</p>
    </el-card>
  </div>
</template>

<style scoped>
.card-header {
  font-weight: 600;
}
</style>
```

---

## 19. 第十五步：创建商品页

### 19.1 新建文件

`src/views/product/index.vue`

### 19.2 放入下面代码

```vue
<template>
  <div class="page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>商品管理</span>
        </div>
      </template>

      <p>Day 3 到 Day 5 在这里逐步完成商品表格和表单。</p>
    </el-card>
  </div>
</template>

<style scoped>
.card-header {
  font-weight: 600;
}
</style>
```

---

## 20. 第十六步：创建订单页

### 20.1 新建文件

`src/views/order/index.vue`

### 20.2 放入下面代码

```vue
<template>
  <div class="page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>订单管理</span>
        </div>
      </template>

      <p>Day 6 在这里完成订单列表和订单详情。</p>
    </el-card>
  </div>
</template>

<style scoped>
.card-header {
  font-weight: 600;
}
</style>
```

---

## 21. 第十七步：创建 404 页面

### 21.1 新建文件

`src/views/error/404.vue`

### 21.2 放入下面代码

```vue
<template>
  <div class="not-found">
    <h1>404</h1>
    <p>页面不存在</p>
    <router-link to="/dashboard">返回首页</router-link>
  </div>
</template>

<style scoped>
.not-found {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
}

.not-found h1 {
  margin: 0;
  font-size: 72px;
  color: #17324d;
}

.not-found p {
  margin: 0;
  color: #6b7280;
}
</style>
```

---

## 22. 第十八步：修改全局样式

### 22.1 文件路径

`src/style.css`

### 22.2 用下面内容替换

```css
:root {
  font-family: "Microsoft YaHei", "PingFang SC", sans-serif;
  line-height: 1.5;
  font-weight: 400;
  color: #1f2937;
  background: #f5f7fb;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

* {
  box-sizing: border-box;
}

html,
body,
#app {
  margin: 0;
  min-height: 100%;
}

body {
  min-width: 1200px;
}

a {
  color: #2f6ea5;
  text-decoration: none;
}

.page {
  min-height: calc(100vh - 100px);
}
```

### 22.3 这里学到什么

Vite 默认样式是演示模板风格，不适合后台项目，要尽早替换掉。

---

## 23. 第十九步：运行项目

在项目根目录执行：

```bash
npm run dev
```

如果正常，你应该看到下面的流程：

1. 先进入 `/login`
2. 点击登录
3. 跳转到 `/dashboard`
4. 左边能看到菜单
5. 点击菜单可以切换到分类、商品、订单页面
6. 点击退出登录会回到 `/login`

---

## 24. 如果运行时报错，你优先检查这几件事

### 24.1 路径大小写

例如：

- `views/login/index.vue`
- `layout/index.vue`
- `store/modules/user.js`

路径写错最常见。

### 24.2 `router-view` 是否写对

`App.vue` 和 `AppMain.vue` 都有 `router-view`，不要漏掉。

### 24.3 `Element Plus` 是否正确引入

确认 `src/main.js` 里有：

```js
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
```

### 24.4 `Pinia` 是否注册

确认 `src/main.js` 里有：

```js
import pinia from './store'
app.use(pinia)
```

---

## 25. 今天做完后你学会了什么

如果你完整做完 Day 1，你已经掌握了后台项目最基础的 5 个能力：

1. 知道项目入口怎么接
2. 知道路由怎么组织页面
3. 知道后台 Layout 怎么拆
4. 知道登录态怎么先用本地方案跑通
5. 知道业务页面应该提前留好位置

这一步做完，后面你再去写 CRUD，就不会乱。

---

## 26. 明天做什么

Day 2 重点就两件事：

1. 把 `category` 页面做成第一个标准 CRUD 页面
2. 开始模仿 RuoYi 的 `system/post/index.vue` 页面结构

也就是明天开始，你会真正接触：

- 查询表单
- 表格
- 分页
- 弹窗
- 表单校验

---

## 27. 一句提醒

今天不要贪多。

今天不是做商城功能，而是把商城后台的“路和墙”搭出来。只要路由、布局、登录跳转、基础页面都顺了，你这一天就是成功的。
