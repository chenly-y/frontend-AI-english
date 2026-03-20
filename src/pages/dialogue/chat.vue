<template>
  <view class="page">
    <!-- 消息列表 -->
    <scroll-view class="message-list" scroll-y :scroll-top="scrollTop">
      <view class="message-item" v-for="msg in messages" :key="msg.id">
        <view :class="['bubble-wrap', msg.role === 'user' ? 'bubble-right' : 'bubble-left']">
          <view class="avatar">
            <text>{{ msg.role === 'user' ? '我' : 'AI' }}</text>
          </view>
          <view :class="['bubble', msg.role === 'user' ? 'bubble-user' : 'bubble-ai']">
            <text class="bubble-text">{{ msg.content }}</text>
            <text class="bubble-time">{{ msg.time }}</text>
          </view>
        </view>
      </view>

      <view v-if="messages.length === 0" class="empty-tip">
        <text class="empty-text">点击下方麦克风按钮，开始对话吧！</text>
      </view>
    </scroll-view>

    <!-- 底部输入区 -->
    <view class="input-area">
      <view class="input-row">
        <input
          class="text-input"
          v-model="inputText"
          placeholder="输入英文消息..."
          @confirm="sendTextMessage"
        />
        <view class="send-btn" @click="sendTextMessage">
          <text class="send-text">发送</text>
        </view>
      </view>
      <view class="voice-row">
        <view
          :class="['voice-btn', isRecording ? 'recording' : '']"
          @touchstart="startRecording"
          @touchend="stopRecording"
        >
          <text class="voice-icon">🎙️</text>
          <text class="voice-label">{{ isRecording ? '录音中...' : '按住说话' }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, nextTick, onMounted } from 'vue'
import { startDialogue, sendMessage } from '../../api/dialogue'

const props = defineProps({ topicId: String, topicName: String })

const messages = ref([])
const inputText = ref('')
const isRecording = ref(false)
const scrollTop = ref(0)
const dialogueId = ref(null)
const loading = ref(false)

const now = () => new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })

const scrollToBottom = () => nextTick(() => { scrollTop.value = Date.now() })

onMounted(async () => {
  const topicId = Number(props.topicId) || undefined
  const res = await startDialogue({ topicId })
  if (res.data) {
    dialogueId.value = res.data.id
    if (res.data.firstMessage) {
      messages.value.push({
        id: res.data.firstMessage.id,
        role: 'ai',
        content: res.data.firstMessage.content,
        time: now(),
      })
    }
  }
})

const sendTextMessage = async () => {
  if (!inputText.value.trim() || loading.value) return
  const text = inputText.value
  inputText.value = ''
  messages.value.push({ id: Date.now(), role: 'user', content: text, time: now() })
  scrollToBottom()

  loading.value = true
  messages.value.push({ id: Date.now() + 1, role: 'ai', content: '...', time: '', _loading: true })
  scrollToBottom()

  try {
    const res = await sendMessage({ dialogueId: dialogueId.value, content: text })
    // 移除 loading 气泡
    const idx = messages.value.findIndex(m => m._loading)
    if (idx !== -1) messages.value.splice(idx, 1)
    if (res.data) {
      messages.value.push({ id: res.data.id || Date.now(), role: 'ai', content: res.data.content, time: now() })
    }
  } catch {
    const idx = messages.value.findIndex(m => m._loading)
    if (idx !== -1) messages.value.splice(idx, 1)
  } finally {
    loading.value = false
    scrollToBottom()
  }
}

const startRecording = () => {
  isRecording.value = true
}

const stopRecording = () => {
  isRecording.value = false
}
</script>

<style scoped>
.page {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: #f5f5f5;
}

.message-list {
  flex: 1;
  padding: 24rpx;
  overflow-y: auto;
}

.message-item {
  margin-bottom: 24rpx;
}

.bubble-wrap {
  display: flex;
  align-items: flex-start;
}

.bubble-right {
  flex-direction: row-reverse;
}

.bubble-left {
  flex-direction: row;
}

.avatar {
  width: 64rpx;
  height: 64rpx;
  border-radius: 50%;
  background: #4A90D9;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 24rpx;
  flex-shrink: 0;
  margin: 0 16rpx;
}

.bubble {
  max-width: 70%;
  padding: 20rpx 24rpx;
  border-radius: 16rpx;
  position: relative;
}

.bubble-user {
  background: #4A90D9;
  color: #fff;
  border-top-right-radius: 4rpx;
}

.bubble-ai {
  background: #fff;
  color: #333;
  border-top-left-radius: 4rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.06);
}

.bubble-text {
  font-size: 28rpx;
  line-height: 1.6;
  display: block;
}

.bubble-time {
  font-size: 20rpx;
  color: rgba(255, 255, 255, 0.7);
  display: block;
  margin-top: 8rpx;
  text-align: right;
}

.bubble-ai .bubble-time {
  color: #c0c4cc;
}

.empty-tip {
  text-align: center;
  padding: 120rpx 0;
}

.empty-text {
  color: #c0c4cc;
  font-size: 28rpx;
}

.input-area {
  background: #fff;
  padding: 16rpx 24rpx;
  padding-bottom: calc(16rpx + env(safe-area-inset-bottom));
  box-shadow: 0 -2rpx 12rpx rgba(0, 0, 0, 0.06);
}

.input-row {
  display: flex;
  align-items: center;
  margin-bottom: 16rpx;
}

.text-input {
  flex: 1;
  height: 72rpx;
  background: #f5f5f5;
  border-radius: 36rpx;
  padding: 0 28rpx;
  font-size: 28rpx;
}

.send-btn {
  margin-left: 16rpx;
  background: #4A90D9;
  border-radius: 36rpx;
  padding: 0 32rpx;
  height: 72rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.send-text {
  color: #fff;
  font-size: 28rpx;
}

.voice-row {
  display: flex;
  justify-content: center;
}

.voice-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16rpx 48rpx;
  background: #f5f5f5;
  border-radius: 40rpx;
  gap: 12rpx;
}

.voice-btn.recording {
  background: #ffe0e0;
}

.voice-icon {
  font-size: 36rpx;
}

.voice-label {
  font-size: 26rpx;
  color: #666;
}
</style>
