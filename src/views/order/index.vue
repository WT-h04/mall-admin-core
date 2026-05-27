<template>
  <div class="page">
    <div class="page-header">
      <div>
        <h2>订单列表</h2>
        <p>管理订单信息与状态。</p>
      </div>
    </div>

     <div class="order-page">
      <el-card>
        <el-form :inline="true" :model="queryParams">
          <el-form-item label="订单号">
            <el-input v-model="queryParams.orderNo" placeholder="请输入订单号" clearable />
          </el-form-item>

          <el-form-item label="用户名称">
            <el-input v-model="queryParams.userName" placeholder="请输入用户名称" clearable />
          </el-form-item>

          <el-form-item label="订单状态">
            <el-select v-model="queryParams.orderStatus" placeholder="请选择状态" clearable>
              <el-option label="待付款" :value="0" />
              <el-option label="待发货" :value="1" />
              <el-option label="已完成" :value="2" />
            </el-select>
          </el-form-item>

          <el-form-item>
            <el-button type="primary" @click="handleQuery">搜索</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-form-item>
        </el-form>
      </el-card>

      <el-card>
        <el-table :data="tableData" border v-loading="loading">
          <el-table-column prop="orderNo" label="订单号" width="180" />
          <el-table-column prop="userName" label="用户" width="120" />
          <el-table-column prop="phone" label="手机号" width="140" />
          <el-table-column prop="totalAmount" label="订单金额" width="120" />
          <el-table-column label="支付状态" width="120">
            <template #default="{ row }">
              <el-tag :type="row.payStatus === 1 ? 'success' : 'warning'">
                {{ row.payStatus === 1 ? '已支付' : '未支付' }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column label="订单状态" width="120">
            <template #default="{ row }">
              <el-tag :type="getOrderStatusType(row.orderStatus)">
                {{ getOrderStatusText(row.orderStatus) }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="createTime" label="下单时间" width="180" />
          <el-table-column label="操作" width="220">
            <template #default="{ row }">
              <el-button v-permission="'order:view'" link type="primary" @click="handleViewDetail(row)">查看详情</el-button>
              <el-button
                v-if="canFinishOrder(row)"
                v-permission="'order:update'"
                link
                type="success"
                @click="handleFinishOrder(row)"
              >
                完成订单
              </el-button>
            </template>
          </el-table-column>
        </el-table>

        <div class="pagination-wrapper">
          <el-pagination
            background
            layout="total, prev, pager, next"
            :total="total"
            :current-page="queryParams.pageNum"
            :page-size="queryParams.pageSize"
            @current-change="handlePageChange"
          />
        </div>
      </el-card>

      <el-dialog v-model="dialogVisible" title="订单详情" width="700px">
        <div v-if="detailData">
          <el-descriptions :column="2" border>
            <el-descriptions-item label="订单号">{{ detailData.orderNo }}</el-descriptions-item>
            <el-descriptions-item label="用户">{{ detailData.userName }}</el-descriptions-item>
            <el-descriptions-item label="手机号">{{ detailData.phone }}</el-descriptions-item>
            <el-descriptions-item label="订单金额">{{ detailData.totalAmount }}</el-descriptions-item>
            <el-descriptions-item label="支付状态">
              {{ detailData.payStatus === 1 ? '已支付' : '未支付' }}
            </el-descriptions-item>
            <el-descriptions-item label="订单状态">
              {{ getOrderStatusText(detailData.orderStatus) }}
            </el-descriptions-item>
            <el-descriptions-item label="下单时间">{{ detailData.createTime }}</el-descriptions-item>
            <el-descriptions-item label="收货地址">{{ detailData.address }}</el-descriptions-item>
            <el-descriptions-item label="备注" :span="2">{{ detailData.remark || '无' }}</el-descriptions-item>
          </el-descriptions>

          <div class="detail-block">
            <h3>商品清单</h3>
            <el-table :data="detailData.items" border>
              <el-table-column prop="productName" label="商品名称" />
              <el-table-column prop="price" label="单价" width="120" />
              <el-table-column prop="quantity" label="数量" width="100" />
            </el-table>
          </div>
        </div>
      </el-dialog>
    </div>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { getOrderList, getOrderDetail, updateOrderStatus } from '../../api/order'
import {
  canFinishOrder,
  getOrderStatusText,
  getOrderStatusType
} from '../../utils/orderRules'

const loading = ref(false)
const total = ref(0)
const tableData = ref([])
const dialogVisible = ref(false)
const detailData = ref(null)

const queryParams = reactive({
  pageNum: 1,
  pageSize: 10,
  orderNo: '',
  userName: '',
  orderStatus: ''
})

async function fetchOrderList() {
  loading.value = true
  try {
    const res = await getOrderList(queryParams)
    tableData.value = res.rows
    total.value = res.total
  } finally {
    loading.value = false
  }
}

function handleQuery() {
  queryParams.pageNum = 1
  fetchOrderList()
}

function handleReset() {
  queryParams.pageNum = 1
  queryParams.orderNo = ''
  queryParams.userName = ''
  queryParams.orderStatus = ''
  fetchOrderList()
}

function handlePageChange(page) {
  queryParams.pageNum = page
  fetchOrderList()
}

async function handleViewDetail(row) {
  const res = await getOrderDetail(row.id)
  detailData.value = res.data
  dialogVisible.value = true
}

async function handleFinishOrder(row) {
  await updateOrderStatus(row.id, 2)
  ElMessage.success('订单状态已更新')
  fetchOrderList()
}

onMounted(() => {
  fetchOrderList()
})
</script>

<style scoped>
.order-page {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.pagination-wrapper {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
}

.detail-block {
  margin-top: 20px;
}

.detail-block h3 {
  margin-bottom: 12px;
}
</style>
m 
