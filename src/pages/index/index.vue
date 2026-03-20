<template>
  <view class="page">
    <!-- 欢迎横幅 -->
    <view class="banner">
      <view class="banner-content">
        <text class="banner-title">Hi, 欢迎回来!</text>
        <text class="banner-subtitle">今天想练习什么英语口语呢？</text>
      </view>
    </view>

    <!-- 今日学习概览 -->
    <view class="section">
      <text class="section-title">今日学习</text>
      <view class="stats-row">
        <view class="stat-item">
          <text class="stat-value">0</text>
          <text class="stat-label">对话次数</text>
        </view>
        <view class="stat-item">
          <text class="stat-value">0</text>
          <text class="stat-label">学习单词</text>
        </view>
        <view class="stat-item">
          <text class="stat-value">0</text>
          <text class="stat-label">练习时长(分)</text>
        </view>
      </view>
    </view>

    <!-- 快捷入口 -->
    <view class="section">
      <text class="section-title">快速开始</text>
      <view class="card-grid">
        <view class="card" @click="navigateTo('/pages/dialogue/topic')">
          <text class="card-icon">💬</text>
          <text class="card-title">开始对话</text>
          <text class="card-desc">AI口语陪练</text>
        </view>
        <view class="card" @click="navigateTo('/pages/exam/index')">
          <text class="card-icon">📝</text>
          <text class="card-title">考试模拟</text>
          <text class="card-desc">KET/PET/FCE</text>
        </view>
        <view class="card" @click="navigateTo('/pages/word/index')">
          <text class="card-icon">📖</text>
          <text class="card-title">单词速背</text>
          <text class="card-desc">闪卡记忆法</text>
        </view>
        <view class="card" @click="navigateTo('/pages/record/index')">
          <text class="card-icon">📊</text>
          <text class="card-title">学习记录</text>
          <text class="card-desc">查看进度</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
const navigateTo = (url) => {
  uni.navigateTo({ url })
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background-color: #f8f8f8;
}

.banner {
  background: linear-gradient(135deg, #4A90D9, #67C23A);
  padding: 60rpx 32rpx 48rpx;
  border-radius: 0 0 32rpx 32rpx;
}

.banner-content {
  color: #fff;
}

.banner-title {
  font-size: 44rpx;
  font-weight: bold;
  display: block;
  margin-bottom: 12rpx;
}

.banner-subtitle {
  font-size: 28rpx;
  opacity: 0.9;
  display: block;
}

.section {
  padding: 32rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 24rpx;
}

.stats-row {
  display: flex;
  background: #fff;
  border-radius: 16rpx;
  padding: 32rpx 0;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.06);
}

.stat-item {
  flex: 1;
  text-align: center;
}

.stat-value {
  font-size: 44rpx;
  font-weight: bold;
  color: #4A90D9;
  display: block;
}

.stat-label {
  font-size: 24rpx;
  color: #909399;
  display: block;
  margin-top: 8rpx;
}

.card-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 24rpx;
}

.card {
  width: calc(50% - 12rpx);
  background: #fff;
  border-radius: 16rpx;
  padding: 32rpx 24rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.06);
  box-sizing: border-box;
}

.card-icon {
  font-size: 48rpx;
  display: block;
  margin-bottom: 16rpx;
}

.card-title {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 8rpx;
}

.card-desc {
  font-size: 24rpx;
  color: #909399;
  display: block;
}
</style>
