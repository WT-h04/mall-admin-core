function wait(time = 200) {
  return new Promise((resolve) => {
    setTimeout(resolve, time)
  })
}

export async function getDashboardData() {
  await wait()

  return {
    cardData: [
      { title: '用户总数', value: 1280 },
      { title: '商品总数', value: 86 },
      { title: '订单总数', value: 362 },
      { title: '总销售额', value: 158600 }
    ],
    trendData: [
      { date: '05-12', orders: 18 },
      { date: '05-13', orders: 21 },
      { date: '05-14', orders: 17 },
      { date: '05-15', orders: 25 },
      { date: '05-16', orders: 20 },
      { date: '05-17', orders: 27 },
      { date: '05-18', orders: 31 }
    ],
    orderSummary: [
      { label: '待付款', value: 8 },
      { label: '待发货', value: 16 },
      { label: '已完成', value: 42 }
    ]
  }
}