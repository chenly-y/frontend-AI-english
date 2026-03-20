<template>
  <view class="page">
    <!-- 考试进度 -->
    <view class="progress-bar">
      <view class="progress-fill" :style="{ width: progress + '%' }"></view>
    </view>
    <view class="progress-info">
      <text class="progress-text">第 {{ currentPart }}/{{ totalParts }} 部分</text>
      <text class="timer">{{ formattedTime }}</text>
    </view>

    <!-- 题目区 -->
    <view class="question-area">
      <view class="question-card">
        <text class="question-label">考官提问：</text>
        <text class="question-text">{{ currentQuestion }}</text>
      </view>
    </view>

    <!-- 对话消息 -->
    <scroll-view class="message-area" scroll-y>
      <view class="message-item" v-for="msg in messages" :key="msg.id">
        <view :class="['bubble', msg.role === 'user' ? 'bubble-user' : 'bubble-examiner']">
          <text class="bubble-role">{{ msg.role === 'user' ? '考生' : '考官' }}</text>
          <text class="bubble-content">{{ msg.content }}</text>
        </view>
      </view>
    </scroll-view>

    <!-- 录音区 -->
    <view class="action-area">
      <view
        :class="['record-btn', isRecording ? 'recording' : '']"
        @touchstart="startRecord"
        @touchend="stopRecord"
      >
        <text class="record-icon">🎙️</text>
        <text class="record-text">{{ isRecording ? '松开结束' : '按住作答' }}</text>
      </view>
      <view class="skip-btn" @click="skipQuestion">
        <text class="skip-text">跳过此题</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const currentPart = ref(1)
const totalParts = ref(4)
const progress = ref(25)
const formattedTime = ref('08:00')
const isRecording = ref(false)
const currentQuestion = ref('Can you tell me about your favorite hobby and why you enjoy it?')

const messages = ref([
  { id: 1, role: 'examiner', content: 'Good morning. My name is Sarah. Can you tell me your name, please?' },
  { id: 2, role: 'user', content: 'Good morning! My name is Li Ming.' },
])

const startRecord = () => {
  isRecording.value = true
}

const stopRecord = () => {
  isRecording.value = false
}

const skipQuestion = () => {
  uni.showToast({ title: '已跳过当前题目', icon: 'none' })
}
</script>

<style scoped>
.page {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: #f8f8f8;
}

.progress-bar {
  height: 6rpx;
  background: #e4e7ed;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #4A90D9, #67C23A);
  transition: width 0.3s;
}

.progress-info {
  display: flex;
  justify-content: space-between;
  padding: 16rpx 24rpx;
  background: #fff;
}

.progress-text {
  font-size: 24rpx;
  color: #909399;
}

.timer {
  font-size: 28rpx;
  color: #F56C6C;
  font-weight: bold;
}

.question-area {
  padding: 24rpx;
}

.question-card {
  background: #fff;
  border-radius: 16rpx;
  padding: 28rpx;
  border-left: 6rpx solid #4A90D9;
}

.question-label {
  font-size: 24rpx;
  color: #909399;
  display: block;
  margin-bottom: 12rpx;
}

.question-text {
  font-size: 30rpx;
  color: #333;
  line-height: 1.6;
  display: block;
}

.message-area {
  flex: 1;
  padding: 0 24rpx;
}

.message-item {
  margin-bottom: 20rpx;
}

.bubble {
  padding: 20rpx 24rpx;
  border-radius: 16rpx;
  max-width: 85%;
}

.bubble-examiner {
  background: #fff;
  margin-right: auto;
}

.bubble-user {
  background: #4A90D9;
  margin-left: auto;
}

.bubble-role {
  font-size: 22rpx;
  display: block;
  margin-bottom: 8rpx;
}

.bubble-examiner .bubble-role {
  color: #909399;
}

.bubble-user .bubble-role {
  color: rgba(255, 255, 255, 0.7);
}

.bubble-content {
  font-size: 28rpx;
  line-height: 1.6;
  display: block;
}

.bubble-user .bubble-content {
  color: #fff;
}

.bubble-examiner .bubble-content {
  color: #333;
}

.action-area {
  background: #fff;
  padding: 24rpx;
  padding-bottom: calc(24rpx + env(safe-area-inset-bottom));
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16rpx;
}

.record-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12rpx;
  width: 80%;
  padding: 24rpx;
  background: #4A90D9;
  border-radius: 44rpx;
}

.record-btn.recording {
  background: #F56C6C;
}

.record-icon {
  font-size: 36rpx;
}

.record-text {
  color: #fff;
  font-size: 30rpx;
  font-weight: bold;
}

.skip-btn {
  padding: 12rpx 32rpx;
}

.skip-text {
  font-size: 26rpx;
  color: #909399;
}
</style>
