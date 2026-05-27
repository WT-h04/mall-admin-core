import { createStorageId, getStorage, setStorage } from '../utils/storage'

const ROLE_STORAGE_KEY = 'mall-admin-role-list'

const defaultRoleList = [
  {
    id: 1,
    name: '管理员',
    code: 'admin',
    status: 1,
    remark: '拥有全部权限',
    createTime: '2026-05-13 10:00:00'
  },
  {
    id: 2,
    name: '运营',
    code: 'operator',
    status: 1,
    remark: '负责商品和订单',
    createTime: '2026-05-13 10:10:00'
  },
  {
    id: 3,
    name: '查看',
    code: 'viewer',
    status: 0,
    remark: '只读角色',
    createTime: '2026-05-13 10:20:00'
  }
]

let roleList = getStorage(ROLE_STORAGE_KEY, defaultRoleList)

function assertUniqueRole(data) {
  const existedName = roleList.find((item) => item.id !== data.id && item.name === data.name)
  if (existedName) {
    throw new Error('角色名称已存在')
  }

  const existedCode = roleList.find((item) => item.id !== data.id && item.code === data.code)
  if (existedCode) {
    throw new Error('角色编码已存在')
  }
}

function wait(time = 200) {
  return new Promise((resolve) => {
    setTimeout(resolve, time)
  })
}

export async function getRoleList(params = {}) {
  await wait()

  const {
    pageNum = 1,
    pageSize = 10,
    name = '',
    status = ''
  } = params

  let list = [...roleList]

  if (name) {
    list = list.filter((item) => item.name.includes(name) || item.code.includes(name))
  }

  if (status !== '' && status !== undefined) {
    list = list.filter((item) => String(item.status) === String(status))
  }

  const total = list.length
  const start = (pageNum - 1) * pageSize
  const rows = list.slice(start, start + pageSize)

  return {
    rows,
    total
  }
}

export async function addRole(data) {
  await wait()
  assertUniqueRole(data)

  const newItem = {
    ...data,
    id: createStorageId(roleList),
    createTime: new Date().toLocaleString('zh-CN', { hour12: false })
  }

  roleList.unshift(newItem)
  setStorage(ROLE_STORAGE_KEY, roleList)

  return {
    data: newItem
  }
}

export async function updateRole(data) {
  await wait()
  assertUniqueRole(data)

  roleList = roleList.map((item) =>
    item.id === data.id ? { ...item, ...data } : item
  )
  setStorage(ROLE_STORAGE_KEY, roleList)

  return {
    data
  }
}

export async function deleteRole(id) {
  await wait()

  roleList = roleList.filter((item) => item.id !== id)
  setStorage(ROLE_STORAGE_KEY, roleList)

  return {
    success: true
  }
}

export async function updateRoleStatus(id, status) {
  await wait()

  roleList = roleList.map((item) =>
    item.id === id ? { ...item, status } : item
  )
  setStorage(ROLE_STORAGE_KEY, roleList)

  return {
    success: true
  }
}
