const TOKEN_KEY = 'mall-admin-token'
const USER_INFO_KEY = 'mall-admin-user'
const PERMISSIONS_KEY = 'mall-admin-permissions'

export function getToken() {
  return localStorage.getItem(TOKEN_KEY) || ''
}

export function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token)
}

export function removeToken() {
  localStorage.removeItem(TOKEN_KEY)
}

export function getUserInfo() {
  const value = localStorage.getItem(USER_INFO_KEY)
  return value ? JSON.parse(value) : null
}

export function setUserInfo(userInfo) {
  localStorage.setItem(USER_INFO_KEY, JSON.stringify(userInfo))
}

export function removeUserInfo() {
  localStorage.removeItem(USER_INFO_KEY)
}

export function getPermissions() {
  const value = localStorage.getItem(PERMISSIONS_KEY)
  return value ? JSON.parse(value) : []
}

export function setPermissions(permissions) {
  localStorage.setItem(PERMISSIONS_KEY, JSON.stringify(permissions))
}

export function removePermissions() {
  localStorage.removeItem(PERMISSIONS_KEY)
}

export function getStorage(key, fallback) {
  const value = localStorage.getItem(key)

  if (!value) return fallback

  try {
    return JSON.parse(value)
  } catch (error) {
    console.warn(`Failed to parse localStorage key: ${key}`, error)
    return fallback
  }
}

export function setStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function createStorageId(list = []) {
  const maxId = list.reduce((max, item) => {
    const id = Number(item?.id)
    return Number.isFinite(id) ? Math.max(max, id) : max
  }, 0)

  return maxId + 1
}
