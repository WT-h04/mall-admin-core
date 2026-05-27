<template>
  <el-sub-menu v-if="hasChildren" :index="String(item.id)">
    <template #title>
      <el-icon v-if="IconComponent" class="menu-icon">
        <component :is="IconComponent" />
      </el-icon>
      <span>{{ item.label }}</span>
    </template>

    <MenuItem
      v-for="child in item.children"
      :key="child.id"
      :item="child"
    />
  </el-sub-menu>

  <el-menu-item v-else :index="item.path">
    <el-icon v-if="IconComponent" class="menu-icon">
      <component :is="IconComponent" />
    </el-icon>
    <span>{{ item.label }}</span>
  </el-menu-item>
</template>

<script setup>
import { computed } from 'vue'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

defineOptions({
  name: 'MenuItem'
})

const props = defineProps({
  item: {
    type: Object,
    required: true
  }
})

const hasChildren = computed(() => props.item.children && props.item.children.length > 0)
const IconComponent = computed(() => ElementPlusIconsVue[props.item.icon])
</script>

<style scoped>
.menu-icon {
  margin-right: 8px;
}
</style>
