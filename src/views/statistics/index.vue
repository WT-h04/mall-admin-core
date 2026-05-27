<template>
  <div class="page">
    <div class="page-header">
      <div>
        <h2>统计看板</h2>
        <p>查看商城核心经营数据概览。</p>
      </div>
    </div>

    <div class="statistics-page">
      <el-row :gutter="16">
        <el-col v-for="item in cardData" :key="item.title" :span="6">
          <el-card>
            <div class="stat-card">
              <span>{{ item.title }}</span>
              <strong>{{ item.value }}</strong>
            </div>
          </el-card>
        </el-col>
      </el-row>

      <el-row :gutter="16" class="section-row">
        <el-col :span="14">
          <el-card>
            <template #header>
              <span>近 7 天订单趋势</span>
            </template>
            <div ref="trendChartRef" class="chart-box"></div>
          </el-card>
        </el-col>

        <el-col :span="10">
          <el-card>
            <template #header>
              <span>订单状态统计</span>
            </template>
            <div ref="statusChartRef" class="chart-box"></div>
          </el-card>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { init, use } from 'echarts/core'
import 'echarts/lib/chart/line'
import 'echarts/lib/chart/pie'
import 'echarts/lib/component/grid'
import 'echarts/lib/component/tooltip'
import { install as CanvasRenderer } from 'echarts/lib/renderer/installCanvasRenderer'
import { getDashboardData } from '../../api/dashboard'

use([CanvasRenderer])

const cardData = ref([])
const trendData = ref([])
const orderSummary = ref([])

const trendChartRef = ref(null)
const statusChartRef = ref(null)

let trendChart = null
let statusChart = null

async function fetchDashboardData() {
  const res = await getDashboardData()
  cardData.value = res.cardData
  trendData.value = res.trendData
  orderSummary.value = res.orderSummary

  await nextTick()
  renderCharts()
}

function renderCharts() {
  if (trendChartRef.value) {
    if (!trendChart) {
      trendChart = init(trendChartRef.value)
    }

    trendChart.setOption({
      tooltip: {
        trigger: 'axis'
      },
      xAxis: {
        type: 'category',
        data: trendData.value.map((item) => item.date)
      },
      yAxis: {
        type: 'value'
      },
      series: [
        {
          name: '订单数',
          type: 'line',
          smooth: true,
          data: trendData.value.map((item) => item.orders),
          lineStyle: {
            color: '#2f6ea5'
          },
          itemStyle: {
            color: '#2f6ea5'
          },
          areaStyle: {
            color: 'rgba(47,110,165,0.12)'
          }
        }
      ]
    })
  }

  if (statusChartRef.value) {
    if (!statusChart) {
      statusChart = init(statusChartRef.value)
    }

    statusChart.setOption({
      tooltip: {
        trigger: 'item'
      },
      series: [
        {
          name: '订单状态',
          type: 'pie',
          radius: ['45%', '70%'],
          avoidLabelOverlap: false,
          label: {
            show: true
          },
          data: orderSummary.value.map((item) => ({
            name: item.label,
            value: item.value
          }))
        }
      ]
    })
  }
}

function handleResize() {
  trendChart && trendChart.resize()
  statusChart && statusChart.resize()
}

onMounted(() => {
  fetchDashboardData()
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)

  if (trendChart) {
    trendChart.dispose()
    trendChart = null
  }

  if (statusChart) {
    statusChart.dispose()
    statusChart = null
  }
})
</script>

<style scoped>
.statistics-page {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.section-row {
  margin-top: 16px;
}

.stat-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.stat-card span {
  color: #6b7280;
}

.stat-card strong {
  font-size: 28px;
  color: #111827;
}

.chart-box {
  height: 320px;
}
</style>
