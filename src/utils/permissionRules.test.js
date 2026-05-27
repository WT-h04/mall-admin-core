import { describe, expect, it } from 'vitest'
import {
  getMockPermissionsByRole,
  hasPermission,
  normalizeRole
} from './permissionRules'

describe('permission rules', () => {
  it('maps Chinese role names to stable role codes', () => {
    expect(normalizeRole('管理员')).toBe('admin')
    expect(normalizeRole('运营')).toBe('operator')
    expect(normalizeRole('查看')).toBe('viewer')
  })

  it('gives admin full operation permissions', () => {
    const permissions = getMockPermissionsByRole('admin')

    expect(hasPermission(permissions, 'user:delete')).toBe(true)
    expect(hasPermission(permissions, 'role:menu')).toBe(true)
    expect(hasPermission(permissions, 'product:delete')).toBe(true)
    expect(hasPermission(permissions, 'order:update')).toBe(true)
  })

  it('allows operator to operate products and orders but not delete data or manage users', () => {
    const permissions = getMockPermissionsByRole('operator')

    expect(hasPermission(permissions, 'category:add')).toBe(true)
    expect(hasPermission(permissions, 'product:edit')).toBe(true)
    expect(hasPermission(permissions, 'order:update')).toBe(true)
    expect(hasPermission(permissions, 'product:delete')).toBe(false)
    expect(hasPermission(permissions, 'user:add')).toBe(false)
    expect(hasPermission(permissions, 'role:menu')).toBe(false)
  })

  it('keeps viewer read-only', () => {
    const permissions = getMockPermissionsByRole('viewer')

    expect(hasPermission(permissions, 'order:view')).toBe(true)
    expect(hasPermission(permissions, 'order:update')).toBe(false)
    expect(hasPermission(permissions, 'category:add')).toBe(false)
    expect(hasPermission(permissions, ['product:edit', 'product:delete'])).toBe(false)
  })
})
