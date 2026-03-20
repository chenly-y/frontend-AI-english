<template>
  <view class="page">
    <!-- 今日任务 -->
    <view class="daily-card">
      <view class="daily-info">
        <text class="daily-title">今日单词任务</text>
        <text class="daily-progress">已完成 0/20 个</text>
      </view>
      <view class="daily-btn" @click="goFlashcard">
        <text class="daily-btn-text">开始学习</text>
      </view>
    </view>

    <!-- 学习方式 -->
    <view class="section">
      <text class="section-title">学习方式</text>
      <view class="mode-list">
        <view class="mode-card" @click="goFlashcard">
          <text class="mode-icon">🃏</text>
          <text class="mode-name">闪卡速记</text>
          <text class="mode-desc">快速记忆单词</text>
        </view>
        <view class="mode-card" @click="goChallenge">
          <text class="mode-icon">🎮</text>
          <text class="mode-name">拼读闯关</text>
          <text class="mode-desc">趣味拼写练习</text>
        </view>
        <view class="mode-card" @click="goReview">
          <text class="mode-icon">📅</text>
          <text class="mode-name">复习计划</text>
          <text class="mode-desc">艾宾浩斯记忆</text>
        </view>
      </view>
    </view>

    <!-- 词库分类 -->
    <view class="section">
      <text class="section-title">词库分类</text>
      <view class="category-list">
        <view class="category-item" v-for="cat in categories" :key="cat.name">
          <view class="category-info">
            <text class="category-name">{{ cat.name }}</text>
            <text class="category-count">{{ cat.count }} 词</text>
          </view>
          <view class="category-progress-bg">
            <view class="category-progress" :style="{ width: cat.progress + '%' }"></view>
          </view>
          <text class="category-percent">{{ cat.progress }}%</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const categories = ref([
  { name: 'KET 核心词汇', count: 1500, progress: 30 },
  { name: 'PET 核心词汇', count: 3000, progress: 15 },
  { name: 'FCE 核心词汇', count: 5000, progress: 5 },
  { name: '日常口语高频', count: 800, progress: 45 },
  { name: '旅行场景词汇', count: 500, progress: 60 },
])

const goFlashcard = () => {
  uni.navigateTo({ url: '/pages/word/flashcard' })
}

const goChallenge = () => {
  uni.navigateTo({ url: '/pages/word/challenge' })
}

const goReview = () => {
  uni.navigateTo({ url: '/pages/word/review' })
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #f8f8f8;
}

.daily-card {
  background: linear-gradient(135deg, #4A90D9, #357ABD);
  margin: 24rpx;
  border-radius: 16rpx;
  padding: 32rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.daily-info {
  color: #fff;
}

.daily-title {
  font-size: 32rpx;
  font-weight: bold;
  display: block;
  margin-bottom: 8rpx;
}

.daily-progress {
  font-size: 24rpx;
  opacity: 0.8;
  display: block;
}

.daily-btn {
  background: rgba(255, 255, 255, 0.25);
  padding: 16rpx 32rpx;
  border-radius: 32rpx;
}

.daily-btn-text {
  color: #fff;
  font-size: 26rpx;
  font-weight: bold;
}

.section {
  padding: 0 24rpx;
  margin-bottom: 32rpx;
}

.section-title {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 20rpx;
}

.mode-list {
  display: flex;
  gap: 20rpx;
}

.mode-card {
  flex: 1;
  background: #fff;
  border-radius: 16rpx;
  padding: 28rpx 16rpx;
  text-align: center;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.04);
}

.mode-icon {
  font-size: 48rpx;
  display: block;
  margin-bottom: 12rpx;
}

.mode-name {
  font-size: 26rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 6rpx;
}

.mode-desc {
  font-size: 22rpx;
  color: #909399;
  display: block;
}

.category-list {
  background: #fff;
  border-radius: 16rpx;
  padding: 16rpx 24rpx;
}

.category-item {
  display: flex;
  align-items: center;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
}

.category-item:last-child {
  border-bottom: none;
}

.category-info {
  width: 220rpx;
  flex-shrink: 0;
}

.category-name {
  font-size: 26rpx;
  color: #333;
  display: block;
}

.category-count {
  font-size: 22rpx;
  color: #909399;
  display: block;
  margin-top: 4rpx;
}

.category-progress-bg {
  flex: 1;
  height: 12rpx;
  background: #f0f0f0;
  border-radius: 6rpx;
  margin: 0 20rpx;
  overflow: hidden;
}

.category-progress {
  height: 100%;
  background: #4A90D9;
  border-radius: 6rpx;
}

.category-percent {
  font-size: 24rpx;
  color: #4A90D9;
  font-weight: bold;
  width: 80rpx;
  text-align: right;
}
</style>
