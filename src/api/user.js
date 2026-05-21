import request from '../utils/request'

let userList = [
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

const useMockCrud = true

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

  let list = [...userList]

  if (username) {
    list = list.filter((item) => item.username.includes(username) || item.nickname.includes(username))
  }

  if (phone) {
    list = list.filter((item) => item.phone.includes(phone))
  }

  if (status !== '' && status !== undefined) {
    list = list.filter((item) => String(item.status) === String(status))
  }

  const total = list.length
  const start = (pageNum - 1) * pageSize
  const rows = list.slice(start, start + pageSize)

  return {
    code: 200,
    rows,
    total
  }
}

export async function addUser(data) {
  await wait()

  const newItem = {
    ...data,
    id: Date.now(),
    createTime: new Date().toLocaleString('zh-CN', { hour12: false })
  }

  userList.unshift(newItem)

  return {
    data: newItem
  }
}

export async function updateUser(data) {
  await wait()

  userList = userList.map((item) =>
    item.id === data.id ? { ...item, ...data } : item
  )

  return {
    data
  }
}

export async function deleteUser(id) {
  await wait()

  userList = userList.filter((item) => item.id !== id)

  return {
    success: true
  }
}

export async function updateUserStatus(id, status) {
  await wait()

  userList = userList.map((item) =>
    item.id === id ? { ...item, status } : item
  )

  return {
    success: true
  }
}