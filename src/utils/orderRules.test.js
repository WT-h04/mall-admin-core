import { describe, expect, it } from 'vitest'
import {
  ORDER_STATUS,
  canFinishOrder,
  getOrderStatusText,
  getOrderStatusType,
  normalizeOrder
} from './orderRules'

describe('order rules', () => {
  it('only allows paid pending-shipment orders to be completed', () => {
    expect(
      canFinishOrder({ payStatus: 1, orderStatus: ORDER_STATUS.pendingShipment })
    ).toBe(true)

    expect(
      canFinishOrder({ payStatus: 0, orderStatus: ORDER_STATUS.pendingShipment })
    ).toBe(false)

    expect(
      canFinishOrder({ payStatus: 1, orderStatus: ORDER_STATUS.completed })
    ).toBe(false)
  })

  it('normalizes unpaid orders back to pending payment', () => {
    expect(
      normalizeOrder({ id: 1, payStatus: 0, orderStatus: ORDER_STATUS.completed })
    ).toMatchObject({
      id: 1,
      payStatus: 0,
      orderStatus: ORDER_STATUS.pendingPayment
    })

    expect(
      normalizeOrder({ id: 2, payStatus: 1, orderStatus: ORDER_STATUS.completed })
    ).toMatchObject({
      id: 2,
      payStatus: 1,
      orderStatus: ORDER_STATUS.completed
    })
  })

  it('maps order status to display text and tag type', () => {
    expect(getOrderStatusText(ORDER_STATUS.pendingPayment)).toBe('待付款')
    expect(getOrderStatusType(ORDER_STATUS.pendingPayment)).toBe('warning')
    expect(getOrderStatusText(ORDER_STATUS.pendingShipment)).toBe('待发货')
    expect(getOrderStatusType(ORDER_STATUS.pendingShipment)).toBe('primary')
    expect(getOrderStatusText(ORDER_STATUS.completed)).toBe('已完成')
    expect(getOrderStatusType(ORDER_STATUS.completed)).toBe('success')
    expect(getOrderStatusText(999)).toBe('未知')
    expect(getOrderStatusType(999)).toBe('info')
  })
})
