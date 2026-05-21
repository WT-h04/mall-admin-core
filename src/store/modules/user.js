import { defineStore } from 'pinia'
import { ref } from 'vue'
import {
  getToken,
  setToken,
  removeToken,
  getUserInfo,
  setUserInfo,
  removeUserInfo
} from '../../utils/storage'
import { login, getUserInfo as fetchUserInfo } from '../../api/auth'

export const useUserStore = defineStore('user', () => {
  const token = ref(getToken())
  const userInfo = ref(getUserInfo() || { name: '' })

  async function loginAction(loginForm) {
    const res = await login(loginForm)

    token.value = res.data.token
    setToken(token.value)

    await getInfoAction()
  }

  async function getInfoAction() {
    const res = await fetchUserInfo()

    userInfo.value = res.data || { name: '' }
    setUserInfo(userInfo.value)
  }

  function logout() {
    token.value = ''
    userInfo.value = { name: '' }

    removeToken()
    removeUserInfo()
  }

  return {
    token,
    userInfo,
    loginAction,
    getInfoAction,
    logout
  }
})