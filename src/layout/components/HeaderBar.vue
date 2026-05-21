<template>
  <header class="header-bar">
    <div class="header-left">
      <el-button text @click="appStore.toggleCollapse()">菜单</el-button>
      <span class="page-title">{{ pageTitle }}</span>
    </div>

    <div class="header-right">
      <span class="user-name">{{ userStore.userInfo.name || 'admin' }}</span>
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

const titleMap = {
  '/dashboard': '首页',
  '/user': '用户列表',
  '/role': '角色列表',
  '/category': '商品分类',
  '/product': '商品列表',
  '/order': '订单列表',
  '/statistics': '统计看板'
}

const pageTitle = computed(() => titleMap[route.path] || '后台管理')

function handleLogout() {
  userStore.logout()
  router.push('/login')
}
</script>

<style scoped>
.header-bar {
  height: 60px;
  background: #fff;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
}

.header-left,
.header-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.page-title {
  font-size: 16px;
  font-weight: 600;
  color: #374151;
}

.user-name {
  color: #4b5563;
}
</style>
