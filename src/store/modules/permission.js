import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import {
  getPermissions,
  getUserInfo,
  setPermissions as savePermissions,
  removePermissions
} from '../../utils/storage'
import {
  getMockPermissionsByRole,
  hasPermission as checkPermission
} from '../../utils/permissionRules'

export const usePermissionStore = defineStore('permission', () => {
  const storedPermissions = getPermissions()
  const storedUserInfo = getUserInfo()
  const initialPermissions = storedUserInfo?.role
    ? getMockPermissionsByRole(storedUserInfo.role)
    : storedPermissions

  const permissions = ref(initialPermissions)

  const permissionSet = computed(() => new Set(permissions.value))

  function setPermissions(nextPermissions = []) {
    permissions.value = Array.from(new Set(nextPermissions))
    savePermissions(permissions.value)
  }

  function setPermissionsByRole(role) {
    setPermissions(getMockPermissionsByRole(role))
  }

  function clearPermissions() {
    permissions.value = []
    removePermissions()
  }

  function hasPermission(permission) {
    return checkPermission(permissions.value, permission)
  }

  return {
    permissions,
    permissionSet,
    setPermissions,
    setPermissionsByRole,
    clearPermissions,
    hasPermission
  }
})
