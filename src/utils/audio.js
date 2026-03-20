/**
 * 音频录制与播放工具函数
 */

let recorderManager = null
let innerAudioContext = null

/**
 * 初始化录音管理器
 * @returns {RecorderManager}
 */
export const getRecorderManager = () => {
  if (!recorderManager) {
    recorderManager = uni.getRecorderManager()
  }
  return recorderManager
}

/**
 * 开始录音
 * @param {Object} options - 录音参数
 * @param {number} options.duration - 最长录音时长（毫秒），默认60000
 * @param {string} options.format - 录音格式，默认 'mp3'
 * @param {number} options.sampleRate - 采样率，默认 16000
 */
export const startRecording = (options = {}) => {
  const manager = getRecorderManager()
  manager.start({
    duration: options.duration || 60000,
    format: options.format || 'mp3',
    sampleRate: options.sampleRate || 16000,
    numberOfChannels: 1,
    encodeBitRate: 48000,
  })
  // TODO: 实现录音状态回调
}

/**
 * 停止录音
 */
export const stopRecording = () => {
  const manager = getRecorderManager()
  manager.stop()
  // TODO: 实现录音停止后的文件处理
}

/**
 * 监听录音结束事件
 * @param {Function} callback - 回调函数，参数为录音文件临时路径
 */
export const onRecordEnd = (callback) => {
  const manager = getRecorderManager()
  manager.onStop((res) => {
    if (callback) {
      callback(res.tempFilePath)
    }
  })
  // TODO: 处理录音错误事件
}

/**
 * 播放音频
 * @param {string} src - 音频文件路径或URL
 */
export const playAudio = (src) => {
  if (!innerAudioContext) {
    innerAudioContext = uni.createInnerAudioContext()
  }
  innerAudioContext.src = src
  innerAudioContext.play()
  // TODO: 实现播放状态回调与错误处理
}

/**
 * 停止播放音频
 */
export const stopAudio = () => {
  if (innerAudioContext) {
    innerAudioContext.stop()
  }
}

/**
 * 上传音频文件
 * @param {string} filePath - 本地文件路径
 * @param {string} url - 上传目标URL
 * @returns {Promise}
 */
export const uploadAudio = (filePath, url) => {
  // TODO: 实现音频文件上传逻辑
  return new Promise((resolve, reject) => {
    uni.uploadFile({
      url,
      filePath,
      name: 'audio',
      success: (res) => resolve(res),
      fail: (err) => reject(err),
    })
  })
}
