import { describe, expect, it } from 'vitest'
import {
  filterByEqualField,
  filterByTextFields,
  paginateList,
  queryList
} from './listQuery'

const users = [
  { id: 1, username: 'admin', nickname: '系统管理员', phone: '13800000001', status: 1 },
  { id: 2, username: 'operator', nickname: '运营人员', phone: '13800000002', status: 1 },
  { id: 3, username: 'viewer', nickname: '查看人员', phone: '13800000003', status: 0 },
  { id: 4, username: 'guest', nickname: '访客', phone: '13900000004', status: 0 }
]

describe('list query helpers', () => {
  it('filters by keyword across multiple text fields', () => {
    const result = filterByTextFields(users, '运营', ['username', 'nickname'])

    expect(result).toHaveLength(1)
    expect(result[0].username).toBe('operator')
  })

  it('filters by equal field while keeping empty value as no-op', () => {
    expect(filterByEqualField(users, 'status', 0).map((item) => item.username)).toEqual([
      'viewer',
      'guest'
    ])
    expect(filterByEqualField(users, 'status', '')).toHaveLength(users.length)
  })

  it('paginates list with total count', () => {
    expect(paginateList(users, 2, 2)).toEqual({
      rows: users.slice(2, 4),
      total: 4
    })
  })

  it('combines text filters, equal filters, sorting and pagination', () => {
    const result = queryList(users, {
      pageNum: 1,
      pageSize: 1,
      textFilters: [{ keyword: 'er', fields: ['username'] }],
      equalFilters: [{ field: 'status', value: 0 }],
      sort: (a, b) => b.id - a.id
    })

    expect(result.total).toBe(1)
    expect(result.rows[0].username).toBe('viewer')
  })
})
