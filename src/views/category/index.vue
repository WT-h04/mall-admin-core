<template>
  <div class="page">
    <div class="page-header">
      <div>
        <h2>商品分类</h2>
        <p>管理商城商品分类信息。</p>
      </div>
    </div>

    <div class="category-page">
      <el-card class="search-card">
        <el-form :inline="true" :model="queryParams">
          <el-form-item label="分类名称">
            <el-input
              v-model="queryParams.name"
              placeholder="请输入分类名称"
              clearable
            />
          </el-form-item>

          <el-form-item label="状态">
            <el-select v-model="queryParams.status" placeholder="请选择状态" clearable>
              <el-option label="启用" :value="1" />
              <el-option label="停用" :value="0" />
            </el-select>
          </el-form-item>

          <el-form-item>
            <el-button type="primary" @click="handleQuery">搜索</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-form-item>
        </el-form>
      </el-card>

      <el-card class="table-card">
        <div class="toolbar">
          <el-button type="primary" @click="handleAdd">新增分类</el-button>
        </div>

        <el-table :data="tableData" border v-loading="loading">
          <el-table-column prop="id" label="ID" width="80" />
          <el-table-column prop="name" label="分类名称" />
          <el-table-column prop="code" label="分类编码" />
          <el-table-column prop="sort" label="排序" width="100" />
          <el-table-column label="状态" width="140">
            <template #default="{ row }">
              <el-switch 
                :model-value="row.status === 1"
                @change="handleStatusChange(row, $event)"
              />
            </template>
          </el-table-column>
          <el-table-column prop="createTime" label="创建时间" width="180" />
          <el-table-column label="操作" width="220">
            <template #default="{ row }">
              <el-button link type="primary" @click="handleEdit(row)">编辑</el-button>
              <el-button link type="danger" @click="handleDelete(row)">删除</el-button>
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

      <el-dialog v-model="dialogVisible" :title="dialogTitle" width="500px">
        <el-form ref="formRef" :model="formData" :rules="rules" label-width="90px">
          <el-form-item label="分类名称" prop="name">
            <el-input v-model="formData.name" placeholder="请输入分类名称" />
          </el-form-item>

          <el-form-item label="分类编码" prop="code">
            <el-input v-model="formData.code" placeholder="请输入分类编码" />
          </el-form-item>

          <el-form-item label="排序" prop="sort">
            <el-input-number v-model="formData.sort" :min="1" />
          </el-form-item>

          <el-form-item label="状态" prop="status">
            <el-radio-group v-model="formData.status">
              <el-radio :value="1">启用</el-radio>
              <el-radio :value="0">停用</el-radio>
            </el-radio-group>
          </el-form-item>

          <el-form-item label="备注" prop="remark">
            <el-input
              v-model="formData.remark"
              type="textarea"
              placeholder="请输入备注"
            />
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
  getCategoryList, 
  deleteCategory, 
  updateCategory, 
  addCategory, 
  updateCategoryStatus 
} from '../../api/category'

const loading = ref(false)
const total = ref(0)
const tableData = ref([])
const dialogVisible = ref(false)
const dialogTitle = ref('新增分类')
const formRef = ref()

const queryParams = reactive({
  pageNum: 1,
  pageSize: 10,
  name: '',
  status: ''
})

const formData = reactive({
  id: null,
  name: '',
  code: '',
  sort: 1,
  status: 1,
  remark: ''
})

const rules = {
  name: [{ required: true, message: '请输入分类名称', trigger: 'blur' }],
  code: [{ required: true, message: '请输入分类编码', trigger: 'blur' }],
  sort: [{ required: true, message: '请输入排序', trigger: 'change' }]
}

function resetFormData() {
  formData.id = null
  formData.name = ''
  formData.code = ''
  formData.sort = 1
  formData.status = 1
  formData.remark = ''
}

async function fetchCategoryList() {
  loading.value = true
  try {
    const res = await getCategoryList(queryParams)
    tableData.value = res.rows
    total.value = res.total
  } finally {
    loading.value = false
  }
}

function handleQuery() {
  queryParams.pageNum = 1
  fetchCategoryList()
}

function handleReset() {
  queryParams.pageNum = 1
  queryParams.name = ''
  queryParams.status = ''
  fetchCategoryList()
}

function handlePageChange(page) {
  queryParams.pageNum = page
  fetchCategoryList()
}

function handleAdd() {
  dialogTitle.value = '新增分类'
  resetFormData()
  dialogVisible.value = true
}

function handleEdit(row) {
  dialogTitle.value = '编辑分类'
  formData.id = row.id
  formData.name = row.name
  formData.code = row.code
  formData.sort = row.sort
  formData.status = row.status
  formData.remark = row.remark
  dialogVisible.value = true
}

function handleSubmit() {
  formRef.value.validate(async (valid) => {
    if (!valid) return

    if (formData.id) {
      await updateCategory({ ...formData })
      ElMessage.success('编辑成功')
    } else {
      await addCategory({ ...formData })
      ElMessage.success('新增成功')
    }

    dialogVisible.value = false
    fetchCategoryList()
  })
}

async function handleDelete(row) {
  await ElMessageBox.confirm(`确认删除分类"${row.name}"吗？`, '删除分类', {
    type: 'warning'
  })
  await deleteCategory(row.id)
  ElMessage.success('删除成功')
  fetchCategoryList()
}

async function handleStatusChange(row, value) {
  await updateCategoryStatus(row.id, value ? 1 : 0)
  ElMessage.success('状态更新成功')
  fetchCategoryList()
}

onMounted(() => {
  fetchCategoryList()
})
</script>

<style scoped>
.category-page {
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
