import request from '../utils/request'
import { createStorageId, getStorage, setStorage } from '../utils/storage'

const CATEGORY_STORAGE_KEY = 'mall-admin-category-list'

const defaultCategoryList = [
  {
    id: 1,
    name: '手机数码',
    code: 'phone',
    sort: 1,
    status: 1,
    remark: '手机和数码产品',
    createTime: '2026-04-26 10:00:00'
  },
  {
    id: 2,
    name: '电脑办公',
    code: 'computer',
    sort: 2,
    status: 1,
    remark: '电脑和办公设备',
    createTime: '2026-04-26 10:10:00'
  },
  {
    id: 3,
    name: '家用电器',
    code: 'appliance',
    sort: 3,
    status: 0,
    remark: '家电产品',
    createTime: '2026-04-26 10:20:00'
  }
]

let categoryList = getStorage(CATEGORY_STORAGE_KEY, defaultCategoryList)

const useMockCrud = true

function assertUniqueCategory(data) {
  const existedName = categoryList.find((item) => item.id !== data.id && item.name === data.name)
  if (existedName) {
    throw new Error('分类名称已存在')
  }

  const existedCode = categoryList.find((item) => item.id !== data.id && item.code === data.code)
  if (existedCode) {
    throw new Error('分类编码已存在')
  }
}

function wait(time = 200) {
  return new Promise((resolve) => {
    setTimeout(resolve, time)
  })
}

export async function getCategoryList(params = {}) {
  if (!useMockCrud) {
    return request({
      url: '/category/list',
      method: 'get',
      params
    })
  }

  await wait()

  const {
    pageNum = 1,
    pageSize = 10,
    name = '',
    status = ''
  } = params

  let list = [...categoryList]

  if (name) {
    list = list.filter((item) => item.name.includes(name))
  }

  if (status !== '' && status !== undefined) {
    list = list.filter((item) => String(item.status) === String(status))
  }

  list.sort((a, b) => Number(a.sort) - Number(b.sort) || Number(a.id) - Number(b.id))

  const total = list.length
  const start = (pageNum - 1) * pageSize
  const rows = list.slice(start, start + pageSize)

  return {
    code: 200,
    rows,
    total
  }
}

export async function addCategory(data) {
  await wait()
  assertUniqueCategory(data)

  const newItem = {
    id: createStorageId(categoryList),
    name: data.name,
    code: data.code,
    sort: data.sort,
    status: data.status,
    remark: data.remark,
    createTime: new Date().toLocaleString('zh-CN', { hour12: false })
  }

  categoryList.unshift(newItem)
  setStorage(CATEGORY_STORAGE_KEY, categoryList)

  return {
    data: newItem
  }
}

export async function updateCategory(data) {
  await wait()
  assertUniqueCategory(data)

  categoryList = categoryList.map((item) =>
    item.id === data.id ? { ...item, ...data } : item
  )
  setStorage(CATEGORY_STORAGE_KEY, categoryList)

  return {
    data
  }
}

export async function deleteCategory(id) {
  await wait()

  categoryList = categoryList.filter((item) => item.id !== id)
  setStorage(CATEGORY_STORAGE_KEY, categoryList)

  return {
    success: true
  }
}

export async function getCategoryDetail(id) {
  await wait()

  const data = categoryList.find((item) => item.id === id)

  return {
    data
  }
}

export async function updateCategoryStatus(id, status) {
  await wait()

  categoryList = categoryList.map((item) =>
    item.id === id ? { ...item, status } : item
  )
  setStorage(CATEGORY_STORAGE_KEY, categoryList)

  return {
    success: true
  }
}
