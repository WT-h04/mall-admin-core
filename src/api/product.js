import request from '../utils/request'
import { createStorageId, getStorage, setStorage } from '../utils/storage'

const PRODUCT_STORAGE_KEY = 'mall-admin-product-list'

const defaultProductList = [
  {
    id: 1,
    name: 'iPhone 15',
    categoryId: 1,
    categoryName: '手机数码',
    image: '',
    price: 5999,
    originPrice: 6999,
    stock: 100,
    status: 1,
    description: '热门手机商品',
    createTime: '2026-05-07 10:00:00'
  },
  {
    id: 2,
    name: 'MacBook Air',
    categoryId: 2,
    categoryName: '电脑办公',
    image: '',
    price: 7999,
    originPrice: 8999,
    stock: 50,
    status: 1,
    description: '轻薄办公电脑',
    createTime: '2026-05-07 10:10:00'
  },
  {
    id: 3,
    name: '空气净化器',
    categoryId: 3,
    categoryName: '家用电器',
    image: '',
    price: 1299,
    originPrice: 1599,
    stock: 80,
    status: 0,
    description: '家庭净化设备',
    createTime: '2026-05-07 10:20:00'
  }
]

let productList = getStorage(PRODUCT_STORAGE_KEY, defaultProductList)

const useMockCrud = true

function wait(time = 200) {
  return new Promise((resolve) => {
    setTimeout(resolve, time)
  })
}

export async function getProductList(params = {}) {
  if (!useMockCrud) {
    return request({
      url: '/product/list',
      method: 'get',
      params
    })
  }

  await wait()

  const {
    pageNum = 1,
    pageSize = 10,
    name = '',
    categoryId = '',
    status = ''
  } = params

  let list = [...productList]

  if (name) {
    list = list.filter((item) => item.name.includes(name))
  }

  if (categoryId !== '' && categoryId !== undefined) {
    list = list.filter((item) => String(item.categoryId) === String(categoryId))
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

export async function addProduct(data) {
  await wait()

  const newItem = {
    ...data,
    id: createStorageId(productList),
    createTime: new Date().toLocaleString('zh-CN', { hour12: false })
  }

  productList.unshift(newItem)
  setStorage(PRODUCT_STORAGE_KEY, productList)

  return {
    data: newItem
  }
}

export async function updateProduct(data) {
  await wait()

  productList = productList.map((item) =>
    item.id === data.id ? { ...item, ...data } : item
  )
  setStorage(PRODUCT_STORAGE_KEY, productList)

  return {
    data
  }
}

export async function deleteProduct(id) {
  await wait()

  productList = productList.filter((item) => item.id !== id)
  setStorage(PRODUCT_STORAGE_KEY, productList)

  return {
    success: true
  }
}

export async function updateProductStatus(id, status) {
  await wait()

  productList = productList.map((item) =>
    item.id === id ? { ...item, status } : item
  )
  setStorage(PRODUCT_STORAGE_KEY, productList)

  return {
    success: true
  }
}
