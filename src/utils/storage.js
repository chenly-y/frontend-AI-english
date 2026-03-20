/**
 * 本地存储工具封装
 */

/**
 * 获取存储项
 * @param {string} key
 * @returns {*} 解析后的值，失败返回null
 */
export const getItem = (key) => {
  try {
    const value = uni.getStorageSync(key)
    if (value) {
      return JSON.parse(value)
    }
    return null
  } catch (e) {
    return uni.getStorageSync(key) || null
  }
}

/**
 * 设置存储项
 * @param {string} key
 * @param {*} value
 */
export const setItem = (key, value) => {
  try {
    const serialized = typeof value === 'string' ? value : JSON.stringify(value)
    uni.setStorageSync(key, serialized)
  } catch (e) {
    console.error('Storage setItem error:', e)
  }
}

/**
 * 移除存储项
 * @param {string} key
 */
export const removeItem = (key) => {
  try {
    uni.removeStorageSync(key)
  } catch (e) {
    console.error('Storage removeItem error:', e)
  }
}

/**
 * 清除所有存储
 */
export const clear = () => {
  try {
    uni.clearStorageSync()
  } catch (e) {
    console.error('Storage clear error:', e)
  }
}
