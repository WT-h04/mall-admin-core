<template>
  <div class="layout">
    <Sidebar />

    <div class="layout-right">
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
}

.layout-right {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}
</style>
