<template>
  <view :class="['chat-bubble', role === 'user' ? 'bubble-right' : 'bubble-left']">
    <view class="bubble-avatar">
      <text class="avatar-label">{{ role === 'user' ? '我' : 'AI' }}</text>
    </view>
    <view :class="['bubble-body', role === 'user' ? 'body-user' : 'body-ai']">
      <text class="bubble-content">{{ content }}</text>
      <text class="bubble-time" v-if="timestamp">{{ timestamp }}</text>
    </view>
  </view>
</template>

<script setup>
defineProps({
  content: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    default: 'ai',
    validator: (v) => ['user', 'ai'].includes(v),
  },
  timestamp: {
    type: String,
    default: '',
  },
})
</script>

<style scoped>
.chat-bubble {
  display: flex;
  align-items: flex-start;
  margin-bottom: 24rpx;
}

.bubble-right {
  flex-direction: row-reverse;
}

.bubble-left {
  flex-direction: row;
}

.bubble-avatar {
  width: 64rpx;
  height: 64rpx;
  border-radius: 50%;
  background: #4A90D9;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin: 0 16rpx;
}

.avatar-label {
  color: #fff;
  font-size: 24rpx;
  font-weight: bold;
}

.bubble-body {
  max-width: 70%;
  padding: 20rpx 24rpx;
  border-radius: 16rpx;
}

.body-user {
  background: #4A90D9;
  border-top-right-radius: 4rpx;
}

.body-ai {
  background: #ffffff;
  border-top-left-radius: 4rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.06);
}

.bubble-content {
  font-size: 28rpx;
  line-height: 1.6;
  display: block;
}

.body-user .bubble-content {
  color: #fff;
}

.body-ai .bubble-content {
  color: #333;
}

.bubble-time {
  font-size: 20rpx;
  display: block;
  margin-top: 8rpx;
  text-align: right;
}

.body-user .bubble-time {
  color: rgba(255, 255, 255, 0.7);
}

.body-ai .bubble-time {
  color: #c0c4cc;
}
</style>
