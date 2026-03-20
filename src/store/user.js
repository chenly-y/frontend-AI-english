import { defineStore } from 'pinia'
import { login as loginApi, getUserInfo as getUserInfoApi } from '../api/user'

export const useUserStore = defineStore('user', {
  state: () => ({
    token: uni.getStorageSync('token') || '',
    userInfo: null,
    isLoggedIn: !!uni.getStorageSync('token'),
  }),

  actions: {
    async login(credentials) {
      const res = await loginApi(credentials)
      this.token = res.data.token
      this.isLoggedIn = true
      uni.setStorageSync('token', res.data.token)
      return res
    },

    logout() {
      this.token = ''
      this.userInfo = null
      this.isLoggedIn = false
      uni.removeStorageSync('token')
      uni.reLaunch({ url: '/pages/login/index' })
    },

    async fetchUserInfo() {
      const res = await getUserInfoApi()
      this.userInfo = res.data
      return res.data
    },
  },
})
