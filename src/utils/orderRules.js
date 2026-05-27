export const ORDER_STATUS = {
  pendingPayment: 0,
  pendingShipment: 1,
  completed: 2
}

export function normalizeOrder(order) {
  if (order.payStatus !== 1 && order.orderStatus !== ORDER_STATUS.pendingPayment) {
    return {
      ...order,
      orderStatus: ORDER_STATUS.pendingPayment
    }
  }

  return order
}

export function canFinishOrder(order) {
  return order.payStatus === 1 && order.orderStatus === ORDER_STATUS.pendingShipment
}

export function getOrderStatusText(status) {
  if (status === ORDER_STATUS.pendingPayment) return '待付款'
  if (status === ORDER_STATUS.pendingShipment) return '待发货'
  if (status === ORDER_STATUS.completed) return '已完成'
  return '未知'
}

export function getOrderStatusType(status) {
  if (status === ORDER_STATUS.pendingPayment) return 'warning'
  if (status === ORDER_STATUS.pendingShipment) return 'primary'
  if (status === ORDER_STATUS.completed) return 'success'
  return 'info'
}
