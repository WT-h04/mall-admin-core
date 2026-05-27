<template>
  <aside class="sidebar" :style="{ width: appStore.isCollapse ? '0px' : '220px' }">
    <div class="sidebar-inner">
      <div class="logo">Mall Admin</div>

      <div v-loading="loading" class="menu-wrapper">
        <el-empty
          v-if="!loading && menuList.length === 0"
          description="暂无菜单"
          :image-size="80"
        />

        <el-menu
          v-else
          :default-active="route.path"
          router
          background-color="#16324f"
          text-color="#ffffff"
          active-text-color="#ffd04b"
        >
          <MenuItem
            v-for="item in menuList"
            :key="item.id"
            :item="item"
          />
        </el-menu>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '../../store/modules/app'
import { useUserStore } from '../../store/modules/user'
import { getMenusByRoleCode } from '../../api/menu'
import MenuItem from './MenuItem.vue'

const route = useRoute()
const appStore = useAppStore()
const userStore = useUserStore()
const menuList = ref([])
const loading = ref(false)

const roleCode = computed(() => userStore.userInfo.role || 'viewer')

async function fetchMenus() {
  loading.value = true

  try {
    const res = await getMenusByRoleCode(roleCode.value)
    menuList.value = res.data || []
  } finally {
    loading.value = false
  }
}

watch(
  roleCode,
  () => {
    fetchMenus()
  },
  { immediate: true }
)
</script>

<style scoped>
.sidebar {
  min-height: 100vh;
  background: #16324f;
  transition: all 0.2s;
  overflow: hidden;
  flex-shrink: 0;
}

.sidebar-inner {
  width: 220px;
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

.menu-wrapper {
  min-height: calc(100vh - 60px);
}

:deep(.el-menu) {
  border-right: none;
  width: 220px;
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

:deep(.el-empty__description p) {
  color: rgba(255, 255, 255, 0.75);
}
</style>
