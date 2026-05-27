<template>
  <div class="page">
    <div class="page-header">
      <div>
        <h2>用户列表</h2>
        <p>管理后台用户账号与状态。</p>
      </div>
    </div>

    <div class="user-page">
      <BaseSearchForm
        v-model="queryParams"
        :fields="searchFields"
        @search="handleQuery"
        @reset="handleReset"
      />

      <el-card class="table-card">
        <div class="toolbar">
          <el-button v-permission="'user:add'" type="primary" @click="handleAdd">
            新增用户
          </el-button>
        </div>

        <BaseTable
          :data="tableData"
          :columns="tableColumns"
          :loading="loading"
          :total="total"
          :page-num="queryParams.pageNum"
          :page-size="queryParams.pageSize"
          @page-change="handlePageChange"
        >
          <template #role="{ row }">
            <el-tag :type="getRoleTagType(row.role)">
              {{ row.role }}
            </el-tag>
          </template>

          <template #status="{ row }">
            <el-switch
              v-permission:disabled="'user:status'"
              :model-value="row.status === 1"
              @change="handleStatusChange(row, $event)"
            />
          </template>

          <template #actions="{ row }">
            <el-button v-permission="'user:edit'" link type="primary" @click="handleEdit(row)">
              编辑
            </el-button>
            <el-button v-permission="'user:delete'" link type="danger" @click="handleDelete(row)">
              删除
            </el-button>
          </template>
        </BaseTable>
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
import BaseSearchForm from '../../components/BaseSearchForm.vue'
import BaseTable from '../../components/BaseTable.vue'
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

const queryParams = ref({
  pageNum: 1,
  pageSize: 10,
  username: '',
  phone: '',
  status: ''
})

const searchFields = [
  {
    type: 'input',
    prop: 'username',
    label: '用户名',
    placeholder: '请输入用户名'
  },
  {
    type: 'input',
    prop: 'phone',
    label: '手机号',
    placeholder: '请输入手机号'
  },
  {
    type: 'select',
    prop: 'status',
    label: '状态',
    placeholder: '请选择状态',
    options: [
      { label: '启用', value: 1 },
      { label: '停用', value: 0 }
    ]
  }
]

const tableColumns = [
  { prop: 'username', label: '用户名', minWidth: 120 },
  { prop: 'nickname', label: '昵称', minWidth: 120 },
  { prop: 'phone', label: '手机号', minWidth: 140 },
  { prop: 'email', label: '邮箱', minWidth: 180 },
  { label: '角色', slot: 'role', width: 110 },
  { label: '状态', slot: 'status', width: 140 },
  { prop: 'createTime', label: '创建时间', width: 180 }
]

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
  phone: [
    { required: true, message: '请输入手机号', trigger: ['blur', 'change'] },
    {
      pattern: /^1[3-9]\d{9}$/,
      message: '请输入正确的 11 位手机号',
      trigger: ['blur', 'change']
    }
  ],
  email: [
    {
      type: 'email',
      message: '请输入正确的邮箱地址',
      trigger: ['blur', 'change']
    }
  ],
  role: [{ required: true, message: '请选择角色', trigger: 'change' }]
}

function getRoleTagType(role) {
  if (role === '管理员') return 'danger'
  if (role === '运营') return 'warning'
  if (role === '查看') return 'info'
  return ''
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
    const res = await getUserList(queryParams.value)
    tableData.value = res.rows
    total.value = res.total
  } finally {
    loading.value = false
  }
}

function handleQuery() {
  queryParams.value.pageNum = 1
  fetchUserList()
}

function handleReset() {
  queryParams.value.pageNum = 1
  fetchUserList()
}

function handlePageChange(page) {
  queryParams.value.pageNum = page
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

    try {
      if (formData.id) {
        await updateUser({ ...formData })
        ElMessage.success('编辑成功')
      } else {
        await addUser({ ...formData })
        ElMessage.success('新增成功')
      }

      dialogVisible.value = false
      fetchUserList()
    } catch (error) {
      ElMessage.error(error.message || '保存失败')
    }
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
</style>
