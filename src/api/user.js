import request from '../utils/request'
import { queryList } from '../utils/listQuery'
import { createStorageId, getStorage, setStorage } from '../utils/storage'

const USER_STORAGE_KEY = 'mall-admin-user-list'

const defaultUserList = [
  {
    id: 1,
    username: 'admin',
    nickname: '系统管理员',
    phone: '13800000001',
    email: 'admin@example.com',
    role: '管理员',
    status: 1,
    createTime: '2026-05-12 10:00:00'
  },
  {
    id: 2,
    username: 'operator',
    nickname: '运营人员',
    phone: '13800000002',
    email: 'operator@example.com',
    role: '运营',
    status: 1,
    createTime: '2026-05-12 10:10:00'
  },
  {
    id: 3,
    username: 'viewer',
    nickname: '查看人员',
    phone: '13800000003',
    email: 'viewer@example.com',
    role: '查看',
    status: 0,
    createTime: '2026-05-12 10:20:00'
  }
]

let userList = getStorage(USER_STORAGE_KEY, defaultUserList)

const useMockCrud = true

function assertUniqueUser(data) {
  const existed = userList.find(
    (item) => item.id !== data.id && item.username === data.username
  )

  if (existed) {
    throw new Error('用户名已存在')
  }
}

function wait(time = 200) {
  return new Promise((resolve) => {
    setTimeout(resolve, time)
  })
}

export async function getUserList(params = {}) {
  if (!useMockCrud) {
    return request({
      url: '/user/list',
      method: 'get',
      params
    })
  }

  await wait()

  const {
    pageNum = 1,
    pageSize = 10,
    username = '',
    phone = '',
    status = ''
  } = params

  const { rows, total } = queryList(userList, {
    pageNum,
    pageSize,
    textFilters: [
      { keyword: username, fields: ['username', 'nickname'] },
      { keyword: phone, fields: ['phone'] }
    ],
    equalFilters: [{ field: 'status', value: status }]
  })

  return {
    code: 200,
    rows,
    total
  }
}

export async function addUser(data) {
  await wait()
  assertUniqueUser(data)

  const newItem = {
    ...data,
    id: createStorageId(userList),
    createTime: new Date().toLocaleString('zh-CN', { hour12: false })
  }

  userList.unshift(newItem)
  setStorage(USER_STORAGE_KEY, userList)

  return {
    data: newItem
  }
}

export async function updateUser(data) {
  await wait()
  assertUniqueUser(data)

  userList = userList.map((item) =>
    item.id === data.id ? { ...item, ...data } : item
  )
  setStorage(USER_STORAGE_KEY, userList)

  return {
    data
  }
}

export async function deleteUser(id) {
  await wait()

  userList = userList.filter((item) => item.id !== id)
  setStorage(USER_STORAGE_KEY, userList)

  return {
    success: true
  }
}

export async function updateUserStatus(id, status) {
  await wait()

  userList = userList.map((item) =>
    item.id === id ? { ...item, status } : item
  )
  setStorage(USER_STORAGE_KEY, userList)

  return {
    success: true
  }
}
