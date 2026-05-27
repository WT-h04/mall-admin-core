import { usePermissionStore } from '../store/modules/permission'

function getRequiredPermissions(binding) {
  const value = binding.value

  if (Array.isArray(value)) {
    return value
  }

  if (typeof value === 'string' && value) {
    return [value]
  }

  return []
}

function applyPermission(el, binding) {
  const permissionStore = usePermissionStore()
  const requiredPermissions = getRequiredPermissions(binding)
  const hasPermission = permissionStore.hasPermission(requiredPermissions)

  if (binding.arg === 'disabled') {
    el.disabled = !hasPermission
    el.classList.toggle('is-disabled', !hasPermission)
    el.setAttribute('aria-disabled', String(!hasPermission))
    return
  }

  if (!el.dataset.permissionDisplay) {
    el.dataset.permissionDisplay = el.style.display || ''
  }

  el.style.display = hasPermission ? el.dataset.permissionDisplay : 'none'
}

export default {
  mounted(el, binding) {
    applyPermission(el, binding)
  },
  updated(el, binding) {
    applyPermission(el, binding)
  }
}

