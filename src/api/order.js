import request from '../utils/request'

let orderList = [
  {
    id: 1,
    orderNo: 'ORD20260509001',
    userName: '张三',
    phone: '13800000001',
    totalAmount: 5999,
    payStatus: 1,
    orderStatus: 1,
    createTime: '2026-05-09 10:00:00',
    address: '上海市浦东新区世纪大道100号',
    remark: '请尽快发货',
    items: [
      {
        productName: 'iPhone 15',
        price: 5999,
        quantity: 1
      }
    ]
  },
  {
    id: 2,
    orderNo: 'ORD20260509002',
    userName: '李四',
    phone: '13800000002',
    totalAmount: 7999,
    payStatus: 1,
    orderStatus: 2,
    createTime: '2026-05-09 10:20:00',
    address: '北京市朝阳区建国路88号',
    remark: '',
    items: [
      {
        productName: 'MacBook Air',
        price: 7999,
        quantity: 1
      }
    ]
  },
  {
    id: 3,
    orderNo: 'ORD20260509003',
    userName: '王五',
    phone: '13800000003',
    totalAmount: 1299,
    payStatus: 0,
    orderStatus: 0,
    createTime: '2026-05-09 11:00:00',
    address: '杭州市西湖区文三路66号',
    remark: '下班后送达',
    items: [
      {
        productName: '空气净化器',
        price: 1299,
        quantity: 1
      }
    ]
  }
]

const useMockCrud = true

function wait(time = 200) {
  return new Promise((resolve) => {
    setTimeout(resolve, time)
  })
}

export async function getOrderList(params = {}) {
  if (!useMockCrud) {
    return request({
      url: '/order/list',
      method: 'get',
      params
    })
  }

  await wait()

  const {
    pageNum = 1,
    pageSize = 10,
    orderNo = '',
    userName = '',
    orderStatus = ''
  } = params

  let list = [...orderList]

  if (orderNo) {
    list = list.filter((item) => item.orderNo.includes(orderNo))
  }

  if (userName) {
    list = list.filter((item) => item.userName.includes(userName))
  }

  if (orderStatus !== '' && orderStatus !== undefined) {
    list = list.filter((item) => String(item.orderStatus) === String(orderStatus))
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

export async function getOrderDetail(id) {
  await wait()

  const data = orderList.find((item) => item.id === id)

  return {
    data
  }
}