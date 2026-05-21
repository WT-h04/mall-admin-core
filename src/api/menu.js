const fullMenuTree = [
  {
    id: 1,
    label: '首页',
    path: '/dashboard'
  },
  {
    id: 2,
    label: '用户管理',
    children: [
      { id: 21, label: '用户列表', path: '/user' }
    ]
  },
  {
    id: 3,
    label: '权限管理',
    children: [
      { id: 31, label: '角色列表', path: '/role' }
    ]
  },
  {
    id: 4,
    label: '商品管理',
    children: [
      { id: 41, label: '商品分类', path: '/category' },
      { id: 42, label: '商品列表', path: '/product' }
    ]
  },
  {
    id: 5,
    label: '订单管理',
    children: [
      { id: 51, label: '订单列表', path: '/order' }
    ]
  },
  {
    id: 6,
    label: '数据统计',
    children: [
      { id: 61, label: '统计看板', path: '/statistics' }
    ]
  }
]

const roleMenuMap = {
  1: [1, 2, 21, 3, 31, 4, 41, 42, 5, 51, 6, 61],
  2: [1, 4, 41, 42, 5, 51, 6, 61],
  3: [1, 5, 51, 6, 61]
}

const roleCodeMap = {
  admin: 1,
  operator: 2,
  viewer: 3
}

function wait(time = 200) {
  return new Promise((resolve) => {
    setTimeout(resolve, time)
  })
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
  return {
    data: roleMenuMap[roleId] || []
  }
}

export async function saveRoleMenus(roleId, menuIds) {
  await wait()
  roleMenuMap[roleId] = menuIds
  return {
    success: true
  }
}

export async function getMenusByRoleCode(roleCode) {
  await wait()

  const roleId = roleCodeMap[roleCode] || 3
  const allowedIds = roleMenuMap[roleId] || []

  return {
    data: filterMenuTree(fullMenuTree, allowedIds)
  }
}