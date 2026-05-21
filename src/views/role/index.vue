<template>
  <div class="page">
    <div class="page-header">
      <div>
        <h2>角色列表</h2>
        <p>配置角色信息与菜单权限。</p>
      </div>
    </div>
    <div class="role-page">
      <el-card>
        <el-form :inline="true" :model="queryParams">
          <el-form-item label="角色名称">
            <el-input v-model="queryParams.name" placeholder="请输入角色名称" clearable />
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

      <el-row :gutter="16">
        <el-col :span="14">
          <el-card>
            <div class="toolbar">
              <el-button type="primary" @click="handleAdd">新增角色</el-button>
            </div>

            <el-table :data="tableData" border v-loading="loading" @row-click="handleSelectRole">
              <el-table-column prop="name" label="角色名称" />
              <el-table-column prop="code" label="角色编码" />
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
                  <el-button link type="primary" @click.stop="handleEdit(row)">编辑</el-button>
                  <el-button link type="danger" @click.stop="handleDelete(row)">删除</el-button>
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
        </el-col>

        <el-col :span="10">
          <el-card>
            <template #header>
              <div class="permission-header">
                <span>菜单权限</span>
                <el-button
                  type="primary"
                  size="small"
                  :disabled="!currentRoleId"
                  @click="handleSaveMenus"
                >
                  保存权限
                </el-button>
              </div>
            </template>

            <div v-if="currentRoleName" class="current-role">
              当前角色：{{ currentRoleName }}
            </div>

            <el-tree
              ref="treeRef"
              :data="menuTree"
              node-key="id"
              show-checkbox
              default-expand-all
              :props="{ label: 'label', children: 'children' }"
            />
          </el-card>
        </el-col>
      </el-row>

      <el-dialog v-model="dialogVisible" :title="dialogTitle" width="520px">
        <el-form ref="formRef" :model="formData" :rules="rules" label-width="90px">
          <el-form-item label="角色名称" prop="name">
            <el-input v-model="formData.name" placeholder="请输入角色名称" />
          </el-form-item>

          <el-form-item label="角色编码" prop="code">
            <el-input v-model="formData.code" placeholder="请输入角色编码" />
          </el-form-item>

          <el-form-item label="状态" prop="status">
            <el-radio-group v-model="formData.status">
              <el-radio :value="1">启用</el-radio>
              <el-radio :value="0">停用</el-radio>
            </el-radio-group>
          </el-form-item>

          <el-form-item label="备注" prop="remark">
            <el-input v-model="formData.remark" type="textarea" placeholder="请输入备注" />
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
  getRoleList,
  addRole,
  updateRole,
  deleteRole,
  updateRoleStatus
} from '../../api/role'
import {
  getMenuTree,
  getRoleMenuIds,
  saveRoleMenus
} from '../../api/menu'

const loading = ref(false)
const total = ref(0)
const tableData = ref([])
const dialogVisible = ref(false)
const dialogTitle = ref('新增角色')
const formRef = ref()
const treeRef = ref()

const currentRoleId = ref(null)
const currentRoleName = ref('')
const menuTree = ref([])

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
  status: 1,
  remark: ''
})

const rules = {
  name: [{ required: true, message: '请输入角色名称', trigger: 'blur' }],
  code: [{ required: true, message: '请输入角色编码', trigger: 'blur' }]
}

function resetFormData() {
  formData.id = null
  formData.name = ''
  formData.code = ''
  formData.status = 1
  formData.remark = ''
}

async function fetchRoleList() {
  loading.value = true
  try {
    const res = await getRoleList(queryParams)
    tableData.value = res.rows
    total.value = res.total
  } finally {
    loading.value = false
  }
}

async function fetchMenuTree() {
  const res = await getMenuTree()
  menuTree.value = res.data
}

function handleQuery() {
  queryParams.pageNum = 1
  fetchRoleList()
}

function handleReset() {
  queryParams.pageNum = 1
  queryParams.name = ''
  queryParams.status = ''
  fetchRoleList()
}

function handlePageChange(page) {
  queryParams.pageNum = page
  fetchRoleList()
}

function handleAdd() {
  dialogTitle.value = '新增角色'
  resetFormData()
  dialogVisible.value = true
}

function handleEdit(row) {
  dialogTitle.value = '编辑角色'
  formData.id = row.id
  formData.name = row.name
  formData.code = row.code
  formData.status = row.status
  formData.remark = row.remark
  dialogVisible.value = true
}

function handleSubmit() {
  formRef.value.validate(async (valid) => {
    if (!valid) return

    if (formData.id) {
      await updateRole({ ...formData })
      ElMessage.success('编辑成功')
    } else {
      await addRole({ ...formData })
      ElMessage.success('新增成功')
    }

    dialogVisible.value = false
    fetchRoleList()
  })
}

async function handleDelete(row) {
  await ElMessageBox.confirm(`确定删除角色“${row.name}”吗？`, '提示', {
    type: 'warning'
  })

  await deleteRole(row.id)
  ElMessage.success('删除成功')
  fetchRoleList()
}

async function handleStatusChange(row, value) {
  await updateRoleStatus(row.id, value ? 1 : 0)
  ElMessage.success('状态更新成功')
  fetchRoleList()
}

async function handleSelectRole(row) {
  currentRoleId.value = row.id
  currentRoleName.value = row.name

  const res = await getRoleMenuIds(row.id)
  treeRef.value.setCheckedKeys(res.data)
}

async function handleSaveMenus() {
  const checkedKeys = treeRef.value.getCheckedKeys()
  const halfCheckedKeys = treeRef.value.getHalfCheckedKeys()
  const menuIds = [...checkedKeys, ...halfCheckedKeys]

  await saveRoleMenus(currentRoleId.value, menuIds)
  ElMessage.success('权限保存成功')
}

onMounted(async () => {
  await fetchRoleList()
  await fetchMenuTree()
})
</script>

<style scoped>
.role-page {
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

.permission-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.current-role {
  margin-bottom: 12px;
  color: #374151;
}
</style>
