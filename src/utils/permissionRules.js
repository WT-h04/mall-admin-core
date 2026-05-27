export const rolePermissionMap = {
  admin: [
    'user:add',
    'user:edit',
    'user:delete',
    'user:status',
    'role:add',
    'role:edit',
    'role:delete',
    'role:status',
    'role:menu',
    'category:add',
    'category:edit',
    'category:delete',
    'category:status',
    'product:add',
    'product:edit',
    'product:delete',
    'product:status',
    'order:view',
    'order:update'
  ],
  operator: [
    'category:add',
    'category:edit',
    'category:status',
    'product:add',
    'product:edit',
    'product:status',
    'order:view',
    'order:update'
  ],
  viewer: ['order:view']
}

export function normalizeRole(role) {
  if (role === '管理员') return 'admin'
  if (role === '运营') return 'operator'
  if (role === '查看') return 'viewer'
  return role || 'viewer'
}

export function getMockPermissionsByRole(role) {
  return rolePermissionMap[normalizeRole(role)] || rolePermissionMap.viewer
}

export function hasPermission(permissions, permission) {
  const requiredPermissions = Array.isArray(permission) ? permission : [permission]

  if (requiredPermissions.length === 0) {
    return true
  }

  const permissionSet = new Set(permissions)
  return requiredPermissions.some((item) => permissionSet.has(item))
}
