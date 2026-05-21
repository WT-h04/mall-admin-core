<template>
  <aside class="sidebar" :style="{ width: appStore.isCollapse ? '64px' : '220px' }">
    <div class="logo">Mall Admin</div>

    <el-menu
      :default-active="route.path"
      router
      :collapse="appStore.isCollapse"
      background-color="#16324f"
      text-color="#ffffff"
      active-text-color="#ffd04b"
    >
      <template v-for="item in menuList" :key="item.id">
        <el-menu-item v-if="!item.children || item.children.length === 0" :index="item.path">
          <span>{{ item.label }}</span>
        </el-menu-item>

        <el-sub-menu v-else :index="String(item.id)">
          <template #title>
            <span>{{ item.label }}</span>
          </template>

          <el-menu-item
            v-for="child in item.children"
            :key="child.id"
            :index="child.path"
          >
            {{ child.label }}
          </el-menu-item>
        </el-sub-menu>
      </template>
    </el-menu>
  </aside>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '../../store/modules/app'
import { useUserStore } from '../../store/modules/user'
import { getMenusByRoleCode } from '../../api/menu'

const route = useRoute()
const appStore = useAppStore()
const userStore = useUserStore()
const menuList = ref([])

async function fetchMenus() {
  const roleCode = userStore.userInfo.role || 'admin'
  const res = await getMenusByRoleCode(roleCode)
  menuList.value = res.data
}

onMounted(() => {
  fetchMenus()
})
</script>

<style scoped>
.sidebar {
  min-height: 100vh;
  background: #16324f;
  transition: all 0.2s;
  overflow: hidden;
}

.logo {
  height: 60px;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 18px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

:deep(.el-menu) {
  border-right: none;
}

:deep(.el-sub-menu__title:hover),
:deep(.el-menu-item:hover) {
  background-color: #21486f;
}

:deep(.el-menu-item.is-active) {
  background-color: #2f6ea5;
  color: #fff !important;
}

:deep(.el-sub-menu__title) {
  font-weight: 500;
}
</style>