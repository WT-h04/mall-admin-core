<template>
  <div class="page">
    <div class="page-header">
      <div>
        <h2>商品列表</h2>
        <p>管理商品基础信息与上下架状态。</p>
      </div>
    </div>

    <div class="product-page">
      <el-card>
        <el-form :inline="true" :model="queryParams">
          <el-form-item label="商品名称">
            <el-input v-model="queryParams.name" placeholder="请输入商品名称" clearable />
          </el-form-item>

          <el-form-item label="商品分类">
            <el-select
              v-model="queryParams.categoryId"
              placeholder="请选择分类"
              clearable
              filterable
              allow-create
              default-first-option
              @change="handleQueryCategoryChange"
            >
              <el-option
                v-for="item in categoryOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </el-form-item>

          <el-form-item label="状态">
            <el-select v-model="queryParams.status" placeholder="请选择状态" clearable>
              <el-option label="上架" :value="1" />
              <el-option label="下架" :value="0" />
            </el-select>
          </el-form-item>

          <el-form-item>
            <el-button type="primary" @click="handleQuery">搜索</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-form-item>
        </el-form>
      </el-card>

      <el-card>
        <div class="toolbar">
          <el-button v-permission="'product:add'" type="primary" @click="handleAdd">新增商品</el-button>
        </div>

        <el-table :data="tableData" border v-loading="loading">
          <el-table-column label="图片" width="90">
            <template #default="{ row }">
              <span>{{ row.image ? '有图片' : '暂无图片' }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="name" label="商品名称" />
          <el-table-column prop="categoryName" label="分类" />
          <el-table-column prop="price" label="售价" width="100" />
          <el-table-column prop="originPrice" label="原价" width="100" />
          <el-table-column prop="stock" label="库存" width="100" />
          <el-table-column label="状态" width="140">
            <template #default="{ row }">
              <el-switch
                v-permission:disabled="'product:status'"
                :model-value="row.status === 1"
                @change="handleStatusChange(row, $event)"
              />
            </template>
          </el-table-column>
          <el-table-column prop="createTime" label="创建时间" width="180" />
          <el-table-column label="操作" width="220">
            <template #default="{ row }">
              <el-button v-permission="'product:edit'" link type="primary" @click="handleEdit(row)">编辑</el-button>
              <el-button v-permission="'product:delete'" link type="danger" @click="handleDelete(row)">删除</el-button>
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

      <el-dialog v-model="dialogVisible" :title="dialogTitle" width="560px">
        <el-form ref="formRef" :model="formData" :rules="rules" label-width="90px">
          <el-form-item label="商品名称" prop="name">
            <el-input v-model="formData.name" placeholder="请输入商品名称" />
          </el-form-item>

          <el-form-item label="商品分类" prop="categoryId">
            <el-select
              v-model="formData.categoryId"
              placeholder="请选择分类"
              filterable
              allow-create
              default-first-option
              value-key="value"
              @change="handleFormCategoryChange"
            >
              <el-option
                v-for="item in categoryOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </el-form-item>

          <el-form-item label="图片地址" prop="image">
            <el-input v-model="formData.image" placeholder="请输入图片地址" />
          </el-form-item>

          <el-form-item label="售价" prop="price">
            <el-input-number v-model="formData.price" :min="0" />
          </el-form-item>

          <el-form-item label="原价" prop="originPrice">
            <el-input-number v-model="formData.originPrice" :min="0" />
          </el-form-item>

          <el-form-item label="库存" prop="stock">
            <el-input-number v-model="formData.stock" :min="0" />
          </el-form-item>

          <el-form-item label="状态" prop="status">
            <el-radio-group v-model="formData.status">
              <el-radio :value="1">上架</el-radio>
              <el-radio :value="0">下架</el-radio>
            </el-radio-group>
          </el-form-item>

          <el-form-item label="商品简介" prop="description">
            <el-input v-model="formData.description" type="textarea" placeholder="请输入商品简介" />
          </el-form-item>
        </el-form>

        <template #footer>
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="handleSubmit">确定</el-button>
        </template>
      </el-dialog>
    </div>    
  </div>
</template>


<script setup>
import { onMounted, reactive, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  getProductList,
  addProduct,
  updateProduct,
  deleteProduct,
  updateProductStatus
} from '../../api/product'
import { addCategory, getCategoryList } from '../../api/category'

const loading = ref(false)
const total = ref(0)
const tableData = ref([])
const dialogVisible = ref(false)
const dialogTitle = ref('新增商品')
const formRef = ref()

const categoryOptions = ref([])

const queryParams = reactive({
  pageNum: 1,
  pageSize: 10,
  name: '',
  categoryId: '',
  status: ''
})

const formData = reactive({
  id: null,
  name: '',
  categoryId: '',
  categoryName: '',
  image: '',
  price: 0,
  originPrice: 0,
  stock: 0,
  status: 1,
  description: ''
})

const rules = {
  name: [{ required: true, message: '请输入商品名称', trigger: 'blur' }],
  categoryId: [{ required: true, message: '请选择商品分类', trigger: 'change' }],
  price: [
    { required: true, message: '请输入售价', trigger: 'change' },
    { type: 'number', min: 0.01, message: '售价必须大于 0', trigger: 'change' }
  ],
  originPrice: [
    { type: 'number', min: 0, message: '原价不能小于 0', trigger: 'change' }
  ],
  stock: [
    { required: true, message: '请输入库存', trigger: 'change' },
    { type: 'number', min: 0, message: '库存不能小于 0', trigger: 'change' }
  ]
}

function resetFormData() {
  formData.id = null
  formData.name = ''
  formData.categoryId = ''
  formData.categoryName = ''
  formData.image = ''
  formData.price = 0
  formData.originPrice = 0
  formData.stock = 0
  formData.status = 1
  formData.description = ''
}

async function fetchProductList() {
  loading.value = true
  try {
    const res = await getProductList(queryParams)
    tableData.value = res.rows
    total.value = res.total
  } finally {
    loading.value = false
  }
}

async function fetchCategoryOptions() {
  const res = await getCategoryList({
    pageNum: 1,
    pageSize: 100,
    status: 1
  })

  categoryOptions.value = res.rows.map((item) => ({
    label: item.name,
    value: item.id,
    sort: item.sort
  }))
}

function isNewCategoryValue(value) {
  return typeof value === 'string' && value.trim()
}

async function createCategoryFromInput(name) {
  const categoryName = name.trim()
  const existed = categoryOptions.value.find((item) => item.label === categoryName)

  if (existed) {
    return existed
  }

  const maxSort = categoryOptions.value.reduce((max, item) => Math.max(max, Number(item.sort) || 0), 0)
  const res = await addCategory({
    name: categoryName,
    code: `custom_${Date.now()}`,
    sort: maxSort + 1,
    status: 1,
    remark: '商品页快捷创建'
  })

  const option = {
    label: res.data.name,
    value: res.data.id,
    sort: res.data.sort
  }

  categoryOptions.value.push(option)
  ElMessage.success(`已创建分类：${categoryName}`)

  return option
}

async function handleQueryCategoryChange(value) {
  if (!isNewCategoryValue(value)) return

  const option = await createCategoryFromInput(value)
  queryParams.categoryId = option.value
}

async function handleFormCategoryChange(value) {
  if (!isNewCategoryValue(value)) return

  const option = await createCategoryFromInput(value)
  formData.categoryId = option.value
  formData.categoryName = option.label
}

function handleQuery() {
  queryParams.pageNum = 1
  fetchProductList()
}

function handleReset() {
  queryParams.pageNum = 1
  queryParams.name = ''
  queryParams.categoryId = ''
  queryParams.status = ''
  fetchProductList()
}

function handlePageChange(page) {
  queryParams.pageNum = page
  fetchProductList()
}

function handleAdd() {
  dialogTitle.value = '新增商品'
  resetFormData()
  dialogVisible.value = true
}

function handleEdit(row) {
  dialogTitle.value = '编辑商品'
  formData.id = row.id
  formData.name = row.name
  formData.categoryId = Number(row.categoryId)
  formData.categoryName = row.categoryName
  formData.image = row.image
  formData.price = row.price
  formData.originPrice = row.originPrice
  formData.stock = row.stock
  formData.status = row.status
  formData.description = row.description
  dialogVisible.value = true
}

function handleSubmit() {
  formRef.value.validate(async (valid) => {
    if (!valid) return

    const category = categoryOptions.value.find((item) => item.value === formData.categoryId)
    const payload = {
      ...formData,
      categoryName: category ? category.label : ''
    }

    if (formData.id) {
      await updateProduct(payload)
      ElMessage.success('编辑成功')
    } else {
      await addProduct(payload)
      ElMessage.success('新增成功')
    }

    dialogVisible.value = false
    fetchProductList()
  })
}

async function handleDelete(row) {
  await ElMessageBox.confirm(`确定删除商品“${row.name}”吗？`, '提示', {
    type: 'warning'
  })

  await deleteProduct(row.id)
  ElMessage.success('删除成功')
  fetchProductList()
}

async function handleStatusChange(row, value) {
  await updateProductStatus(row.id, value ? 1 : 0)
  ElMessage.success('状态更新成功')
  fetchProductList()
}

onMounted(() => {
  fetchCategoryOptions()
  fetchProductList()
})
</script>

<style scoped>
.product-page {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.toolbar {
  margin-bottom: 16px;
}

.pagination-wrapper {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
}
</style>
