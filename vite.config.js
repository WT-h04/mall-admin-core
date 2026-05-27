import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src')
    }
  },
  build: {
    rolldownOptions: {
      output: {
        manualChunks(id) {
          const normalizedId = id.split(path.sep).join('/')

          if (!normalizedId.includes('/node_modules/')) {
            return
          }

          if (
            normalizedId.includes('/node_modules/vue/') ||
            normalizedId.includes('/node_modules/@vue/') ||
            normalizedId.includes('/node_modules/vue-router/') ||
            normalizedId.includes('/node_modules/pinia/')
          ) {
            return 'vendor-vue'
          }

          if (normalizedId.includes('/node_modules/@element-plus/')) {
            return 'vendor-element-plus-icons'
          }

          if (normalizedId.includes('/node_modules/element-plus/es/components/')) {
            const componentName = normalizedId.split('/node_modules/element-plus/es/components/')[1]?.split('/')[0]
            const dataComponents = ['table', 'table-column', 'pagination', 'tree']
            const formComponents = [
              'button',
              'date-picker',
              'form',
              'form-item',
              'input',
              'input-number',
              'option',
              'radio',
              'radio-group',
              'select',
              'switch'
            ]
            const feedbackComponents = ['dialog', 'message', 'message-box', 'overlay', 'loading']
            const layoutComponents = [
              'card',
              'col',
              'descriptions',
              'descriptions-item',
              'empty',
              'icon',
              'menu',
              'menu-item',
              'row',
              'sub-menu',
              'tag'
            ]

            if (dataComponents.includes(componentName)) return 'element-plus-data'
            if (formComponents.includes(componentName)) return 'element-plus-form'
            if (feedbackComponents.includes(componentName)) return 'element-plus-feedback'
            if (layoutComponents.includes(componentName)) return 'element-plus-layout'
            return 'element-plus-components'
          }

          if (normalizedId.includes('/node_modules/element-plus/')) {
            return 'element-plus-core'
          }

          if (normalizedId.includes('/node_modules/zrender/')) {
            return 'vendor-zrender'
          }

          if (
            normalizedId.includes('/node_modules/echarts/charts') ||
            normalizedId.includes('/node_modules/echarts/lib/chart/')
          ) {
            return 'echarts-charts'
          }

          if (
            normalizedId.includes('/node_modules/echarts/components') ||
            normalizedId.includes('/node_modules/echarts/lib/component/')
          ) {
            return 'echarts-components'
          }

          if (
            normalizedId.includes('/node_modules/echarts/renderers') ||
            normalizedId.includes('/node_modules/echarts/lib/renderer/')
          ) {
            return 'echarts-renderers'
          }

          if (
            normalizedId.includes('/node_modules/echarts/core') ||
            normalizedId.includes('/node_modules/echarts/lib/core/') ||
            normalizedId.includes('/node_modules/echarts/lib/extension')
          ) {
            return 'echarts-core'
          }

          if (
            normalizedId.includes('/node_modules/echarts/lib/coord/') ||
            normalizedId.includes('/node_modules/echarts/lib/data/') ||
            normalizedId.includes('/node_modules/echarts/lib/model/') ||
            normalizedId.includes('/node_modules/echarts/lib/view/')
          ) {
            return 'echarts-model'
          }

          if (
            normalizedId.includes('/node_modules/echarts/lib/util/') ||
            normalizedId.includes('/node_modules/echarts/lib/visual/') ||
            normalizedId.includes('/node_modules/echarts/lib/processor/') ||
            normalizedId.includes('/node_modules/echarts/lib/layout/')
          ) {
            return 'echarts-utils'
          }

          if (normalizedId.includes('/node_modules/echarts/')) {
            return 'echarts-shared'
          }

          if (normalizedId.includes('/node_modules/axios/')) {
            return 'vendor-axios'
          }

          return 'vendor'
        }
      }
    }
  }
})
