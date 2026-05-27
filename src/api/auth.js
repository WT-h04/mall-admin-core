function wait(time = 200) {
  return new Promise((resolve) => {
    setTimeout(resolve, time)
  })
}

const userMap = {
  admin: {
    token: 'mock-admin-token',
    userInfo: {
      name: 'admin',
      role: 'admin'
    }
  },
  operator: {
    token: 'mock-operator-token',
    userInfo: {
      name: 'operator',
      role: 'operator'
    }
  },
  viewer: {
    token: 'mock-viewer-token',
    userInfo: {
      name: 'viewer',
      role: 'viewer'
    }
  }
}

let currentUser = null

export async function login(data) {
  await wait()

  const user = userMap[data.username]

  if (!user || data.password !== '123456') {
    return Promise.reject(new Error('用户名或密码错误'))
  }

  currentUser = user.userInfo

  return {
    code: 200,
    data: {
      token: user.token
    }
  }
}

export async function getUserInfo() {
  await wait()

  return {
    code: 200,
    data: currentUser || userMap.admin.userInfo
  }
}
