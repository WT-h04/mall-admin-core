const fullMenuTree = [
  {
    id: 1,
    label: '首页',
    path: '/dashboard',
    icon: 'House'
  },
  {
    id: 2,
    label: '用户管理',
    icon: 'User',
    children: [
      { id: 21, label: '用户列表', path: '/user', icon: 'UserFilled' }
    ]
  },
  {
    id: 3,
    label: '权限管理',
    icon: 'Lock',
    children: [
      { id: 31, label: '角色列表', path: '/role', icon: 'Avatar' }
    ]
  },
  {
    id: 4,
    label: '商品管理',
    icon: 'Goods',
    children: [
      { id: 41, label: '商品分类', path: '/category', icon: 'Menu' },
      { id: 42, label: '商品列表', path: '/product', icon: 'ShoppingBag' }
    ]
  },
  {
    id: 5,
    label: '订单管理',
    icon: 'Tickets',
    children: [
      { id: 51, label: '订单列表', path: '/order', icon: 'Document' }
    ]
  },
  {
    id: 6,
    label: '数据统计',
    icon: 'DataAnalysis',
    children: [
      { id: 61, label: '统计看板', path: '/statistics', icon: 'TrendCharts' }
    ]
  }
]

const roleMenuMap = {
  admin: [1, 2, 21, 3, 31, 4, 41, 42, 5, 51, 6, 61],
  operator: [1, 4, 41, 42, 5, 51, 6, 61],
  viewer: [1, 5, 51, 6, 61]
}

const roleIdMap = {
  1: 'admin',
  2: 'operator',
  3: 'viewer'
}

function wait(time = 200) {
  return new Promise((resolve) => {
    setTimeout(resolve, time)
  })
}

function normalizeRole(role) {
  if (role === '管理员') return 'admin'
  if (role === '运营') return 'operator'
  if (role === '查看') return 'viewer'
  return role || 'viewer'
}

function filterMenuTree(tree, allowedIds) {
  return tree
    .map((item) => {
      const hasSelf = allowedIds.includes(item.id)
      const children = item.children ? filterMenuTree(item.children, allowedIds) : []

      if (hasSelf || children.length) {
        return {
          ...item,
          children
        }
      }

      return null
    })
    .filter(Boolean)
}

export async function getMenuTree() {
  await wait()

  return {
    data: fullMenuTree
  }
}

export async function getRoleMenuIds(roleId) {
  await wait()

  const roleCode = roleIdMap[roleId] || 'viewer'

  return {
    data: roleMenuMap[roleCode] || []
  }
}

export async function saveRoleMenus(roleId, menuIds) {
  await wait()

  const roleCode = roleIdMap[roleId] || 'viewer'
  roleMenuMap[roleCode] = menuIds

  return {
    success: true
  }
}

export async function getMenusByRoleCode(roleCode) {
  await wait()

  const normalizedRole = normalizeRole(roleCode)
  const allowedIds = roleMenuMap[normalizedRole] || roleMenuMap.viewer

  return {
    data: filterMenuTree(fullMenuTree, allowedIds)
  }
}
