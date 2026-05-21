<template>
  <div class="page">
    <div class="page-header">
      <div>
        <h2>用户列表</h2>
        <p>管理后台用户账号与状态。</p>
      </div>
    </div>
    <div class="user-page">
      <el-card>
        <el-form :inline="true" :model="queryParams">
          <el-form-item label="用户名">
            <el-input v-model="queryParams.username" placeholder="请输入用户名" clearable />
          </el-form-item>

          <el-form-item label="手机号">
            <el-input v-model="queryParams.phone" placeholder="请输入手机号" clearable />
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

      <el-card>
        <div class="toolbar">
          <el-button type="primary" @click="handleAdd">新增用户</el-button>
        </div>

        <el-table :data="tableData" border v-loading="loading">
          <el-table-column prop="username" label="用户名" />
          <el-table-column prop="nickname" label="昵称" />
          <el-table-column prop="phone" label="手机号" />
          <el-table-column prop="email" label="邮箱" />
          <el-table-column prop="role" label="角色" />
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

      <el-dialog v-model="dialogVisible" :title="dialogTitle" width="560px">
        <el-form ref="formRef" :model="formData" :rules="rules" label-width="90px">
          <el-form-item label="用户名" prop="username">
            <el-input v-model="formData.username" placeholder="请输入用户名" />
          </el-form-item>

          <el-form-item label="昵称" prop="nickname">
            <el-input v-model="formData.nickname" placeholder="请输入昵称" />
          </el-form-item>

          <el-form-item label="手机号" prop="phone">
            <el-input v-model="formData.phone" placeholder="请输入手机号" />
          </el-form-item>

          <el-form-item label="邮箱" prop="email">
            <el-input v-model="formData.email" placeholder="请输入邮箱" />
          </el-form-item>

          <el-form-item label="角色" prop="role">
            <el-select v-model="formData.role" placeholder="请选择角色">
              <el-option label="管理员" value="管理员" />
              <el-option label="运营" value="运营" />
              <el-option label="查看" value="查看" />
            </el-select>
          </el-form-item>

          <el-form-item label="状态" prop="status">
            <el-radio-group v-model="formData.status">
              <el-radio :value="1">启用</el-radio>
              <el-radio :value="0">停用</el-radio>
            </el-radio-group>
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
  getUserList,
  addUser,
  updateUser,
  deleteUser,
  updateUserStatus
} from '../../api/user'

const loading = ref(false)
const total = ref(0)
const tableData = ref([])
const dialogVisible = ref(false)
const dialogTitle = ref('新增用户')
const formRef = ref()

const queryParams = reactive({
  pageNum: 1,
  pageSize: 10,
  username: '',
  phone: '',
  status: ''
})

const formData = reactive({
  id: null,
  username: '',
  nickname: '',
  phone: '',
  email: '',
  role: '',
  status: 1
})

const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  nickname: [{ required: true, message: '请输入昵称', trigger: 'blur' }],
  phone: [{ required: true, message: '请输入手机号', trigger: 'blur' }],
  role: [{ required: true, message: '请选择角色', trigger: 'change' }]
}

function resetFormData() {
  formData.id = null
  formData.username = ''
  formData.nickname = ''
  formData.phone = ''
  formData.email = ''
  formData.role = ''
  formData.status = 1
}

async function fetchUserList() {
  loading.value = true
  try {
    const res = await getUserList(queryParams)
    tableData.value = res.rows
    total.value = res.total
  } finally {
    loading.value = false
  }
}

function handleQuery() {
  queryParams.pageNum = 1
  fetchUserList()
}

function handleReset() {
  queryParams.pageNum = 1
  queryParams.username = ''
  queryParams.phone = ''
  queryParams.status = ''
  fetchUserList()
}

function handlePageChange(page) {
  queryParams.pageNum = page
  fetchUserList()
}

function handleAdd() {
  dialogTitle.value = '新增用户'
  resetFormData()
  dialogVisible.value = true
}

function handleEdit(row) {
  dialogTitle.value = '编辑用户'
  formData.id = row.id
  formData.username = row.username
  formData.nickname = row.nickname
  formData.phone = row.phone
  formData.email = row.email
  formData.role = row.role
  formData.status = row.status
  dialogVisible.value = true
}

function handleSubmit() {
  formRef.value.validate(async (valid) => {
    if (!valid) return

    if (formData.id) {
      await updateUser({ ...formData })
      ElMessage.success('编辑成功')
    } else {
      await addUser({ ...formData })
      ElMessage.success('新增成功')
    }

    dialogVisible.value = false
    fetchUserList()
  })
}

async function handleDelete(row) {
  await ElMessageBox.confirm(`确定删除用户“${row.username}”吗？`, '提示', {
    type: 'warning'
  })

  await deleteUser(row.id)
  ElMessage.success('删除成功')
  fetchUserList()
}

async function handleStatusChange(row, value) {
  await updateUserStatus(row.id, value ? 1 : 0)
  ElMessage.success('状态更新成功')
  fetchUserList()
}

onMounted(() => {
  fetchUserList()
})
</script>

<style scoped>
.user-page {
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
