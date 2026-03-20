import { tryMock } from './mock/index'

const BASE_URL = '/api'

/**
 * 是否启用 Mock 模式
 * true  = 始终使用 mock 数据（不请求后端）
 * false = 始终请求后端
 * 'auto' = 先请求后端，失败时自动降级到 mock
 */
const MOCK_MODE = 'auto'

/** 发起真实网络请求 */
const realRequest = (options = {}) => {
  return new Promise((resolve, reject) => {
    const token = uni.getStorageSync('token')

    const header = {
      'Content-Type': 'application/json',
      ...options.header,
    }

    if (token) {
      header['Authorization'] = `Bearer ${token}`
    }

    uni.request({
      url: BASE_URL + options.url,
      method: options.method || 'GET',
      data: options.data || {},
      header,
      success: (res) => {
        if (res.statusCode === 200) {
          if (res.data.code === 0 || res.data.code === 200) {
            resolve(res.data)
          } else {
            uni.showToast({
              title: res.data.message || '请求失败',
              icon: 'none',
            })
            reject(res.data)
          }
        } else if (res.statusCode === 401) {
          uni.removeStorageSync('token')
          uni.reLaunch({ url: '/pages/login/index' })
          reject(res.data)
        } else {
          uni.showToast({
            title: `请求错误 (${res.statusCode})`,
            icon: 'none',
          })
          reject(res.data)
        }
      },
      fail: (err) => {
        reject(err)
      },
    })
  })
}

/** 统一请求入口：根据 MOCK_MODE 决定走 mock 还是真实请求 */
const request = async (options = {}) => {
  const method = options.method || 'GET'
  const url = BASE_URL + options.url

  // 强制 mock 模式
  if (MOCK_MODE === true) {
    return tryMock(method, url, options.data)
  }

  // 强制真实请求
  if (MOCK_MODE === false) {
    return realRequest(options)
  }

  // auto 模式：先尝试真实请求，失败则降级 mock
  try {
    return await realRequest(options)
  } catch (err) {
    console.warn(`[Request] 后端请求失败，自动降级到 Mock 数据`, err)
    return tryMock(method, url, options.data)
  }
}

export const get = (url, data) => request({ url, method: 'GET', data })

export const post = (url, data) => request({ url, method: 'POST', data })

export const put = (url, data) => request({ url, method: 'PUT', data })

export const del = (url, data) => request({ url, method: 'DELETE', data })

export default request
