<template>
  <view class="page">
    <view class="header-card">
      <text class="header-title">复习计划</text>
      <text class="header-desc">基于艾宾浩斯遗忘曲线，科学安排复习</text>
    </view>

    <!-- 今日复习 -->
    <view class="section">
      <view class="section-header">
        <text class="section-title">今日待复习</text>
        <text class="section-count">{{ todayWords.length }} 词</text>
      </view>
      <view class="word-list">
        <view class="word-item" v-for="word in todayWords" :key="word.id">
          <view class="word-main">
            <text class="word-en">{{ word.word }}</text>
            <text class="word-zh">{{ word.meaning }}</text>
          </view>
          <view :class="['word-status', word.status]">
            <text class="status-text">{{ word.statusText }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 复习日历 -->
    <view class="section">
      <text class="section-title">复习日程</text>
      <view class="schedule-list">
        <view class="schedule-item" v-for="day in schedule" :key="day.date">
          <text class="schedule-date">{{ day.date }}</text>
          <text class="schedule-count">{{ day.count }} 词</text>
          <view :class="['schedule-dot', day.done ? 'done' : 'pending']"></view>
        </view>
      </view>
    </view>

    <view class="start-btn" @click="startReview">
      <text class="start-text">开始复习</text>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const todayWords = ref([
  { id: 1, word: 'accomplish', meaning: '完成，实现', status: 'pending', statusText: '待复习' },
  { id: 2, word: 'beneficial', meaning: '有益的', status: 'pending', statusText: '待复习' },
  { id: 3, word: 'contribute', meaning: '贡献', status: 'done', statusText: '已复习' },
  { id: 4, word: 'demonstrate', meaning: '演示，证明', status: 'pending', statusText: '待复习' },
])

const schedule = ref([
  { date: '今天', count: 20, done: false },
  { date: '明天', count: 15, done: false },
  { date: '后天', count: 10, done: false },
  { date: '3天后', count: 25, done: false },
  { date: '7天后', count: 30, done: false },
])

const startReview = () => {
  uni.navigateTo({ url: '/pages/word/flashcard' })
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #f8f8f8;
  padding-bottom: 140rpx;
}

.header-card {
  background: linear-gradient(135deg, #E6A23C, #F5C76A);
  padding: 36rpx 32rpx;
  color: #fff;
}

.header-title {
  font-size: 36rpx;
  font-weight: bold;
  display: block;
  margin-bottom: 8rpx;
}

.header-desc {
  font-size: 26rpx;
  opacity: 0.9;
  display: block;
}

.section {
  padding: 24rpx;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16rpx;
}

.section-title {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 16rpx;
}

.section-count {
  font-size: 26rpx;
  color: #4A90D9;
}

.word-list {
  background: #fff;
  border-radius: 16rpx;
  padding: 0 24rpx;
}

.word-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24rpx 0;
  border-bottom: 1rpx solid #f5f5f5;
}

.word-item:last-child {
  border-bottom: none;
}

.word-en {
  font-size: 28rpx;
  font-weight: bold;
  color: #333;
  display: block;
}

.word-zh {
  font-size: 24rpx;
  color: #909399;
  display: block;
  margin-top: 4rpx;
}

.word-status {
  padding: 8rpx 20rpx;
  border-radius: 20rpx;
  font-size: 22rpx;
}

.word-status.pending {
  background: #fdf6ec;
}

.word-status.pending .status-text {
  color: #E6A23C;
}

.word-status.done {
  background: #f0f9eb;
}

.word-status.done .status-text {
  color: #67C23A;
}

.schedule-list {
  background: #fff;
  border-radius: 16rpx;
  padding: 16rpx 24rpx;
}

.schedule-item {
  display: flex;
  align-items: center;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #f5f5f5;
}

.schedule-item:last-child {
  border-bottom: none;
}

.schedule-date {
  font-size: 26rpx;
  color: #333;
  width: 140rpx;
}

.schedule-count {
  flex: 1;
  font-size: 26rpx;
  color: #909399;
}

.schedule-dot {
  width: 20rpx;
  height: 20rpx;
  border-radius: 50%;
}

.schedule-dot.done {
  background: #67C23A;
}

.schedule-dot.pending {
  background: #dcdfe6;
}

.start-btn {
  position: fixed;
  bottom: 48rpx;
  left: 32rpx;
  right: 32rpx;
  height: 88rpx;
  background: #4A90D9;
  border-radius: 44rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.start-text {
  color: #fff;
  font-size: 30rpx;
  font-weight: bold;
}
</style>
