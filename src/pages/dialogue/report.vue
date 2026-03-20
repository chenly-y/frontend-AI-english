<template>
  <view class="page">
    <view class="report-header">
      <text class="report-title">对话报告</text>
      <text class="report-date">2026年3月19日</text>
    </view>

    <!-- 总分 -->
    <view class="score-card">
      <view class="score-circle">
        <text class="score-value">85</text>
        <text class="score-unit">分</text>
      </view>
      <text class="score-label">综合评分</text>
    </view>

    <!-- 分项评分 -->
    <view class="section">
      <text class="section-title">分项评分</text>
      <view class="score-list">
        <view class="score-item">
          <text class="score-name">发音准确度</text>
          <view class="score-bar-wrap">
            <view class="score-bar" style="width: 80%"></view>
          </view>
          <text class="score-num">80</text>
        </view>
        <view class="score-item">
          <text class="score-name">语法正确性</text>
          <view class="score-bar-wrap">
            <view class="score-bar" style="width: 85%"></view>
          </view>
          <text class="score-num">85</text>
        </view>
        <view class="score-item">
          <text class="score-name">词汇丰富度</text>
          <view class="score-bar-wrap">
            <view class="score-bar" style="width: 75%"></view>
          </view>
          <text class="score-num">75</text>
        </view>
        <view class="score-item">
          <text class="score-name">流畅度</text>
          <view class="score-bar-wrap">
            <view class="score-bar" style="width: 90%"></view>
          </view>
          <text class="score-num">90</text>
        </view>
      </view>
    </view>

    <!-- 改进建议 -->
    <view class="section">
      <text class="section-title">改进建议</text>
      <view class="suggestion-card">
        <text class="suggestion-text">1. 注意 "th" 音的发音，舌头需要放在上下齿之间。</text>
        <text class="suggestion-text">2. 尝试使用更多连接词使表达更流畅。</text>
        <text class="suggestion-text">3. 可以多练习过去式的不规则变化。</text>
      </view>
    </view>

    <view class="btn-group">
      <view class="btn-primary" @click="goBack">
        <text class="btn-text">继续练习</text>
      </view>
    </view>
  </view>
</template>

<script setup>
const goBack = () => {
  uni.navigateBack()
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #f8f8f8;
  padding-bottom: 120rpx;
}

.report-header {
  background: linear-gradient(135deg, #4A90D9, #67C23A);
  padding: 40rpx 32rpx;
  color: #fff;
  text-align: center;
}

.report-title {
  font-size: 36rpx;
  font-weight: bold;
  display: block;
}

.report-date {
  font-size: 24rpx;
  opacity: 0.8;
  display: block;
  margin-top: 8rpx;
}

.score-card {
  background: #fff;
  margin: -20rpx 32rpx 24rpx;
  border-radius: 16rpx;
  padding: 40rpx;
  text-align: center;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
}

.score-circle {
  display: inline-flex;
  align-items: baseline;
  justify-content: center;
}

.score-value {
  font-size: 80rpx;
  font-weight: bold;
  color: #4A90D9;
}

.score-unit {
  font-size: 28rpx;
  color: #909399;
  margin-left: 8rpx;
}

.score-label {
  font-size: 26rpx;
  color: #909399;
  display: block;
  margin-top: 8rpx;
}

.section {
  padding: 0 32rpx;
  margin-bottom: 32rpx;
}

.section-title {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 20rpx;
}

.score-list {
  background: #fff;
  border-radius: 16rpx;
  padding: 24rpx;
}

.score-item {
  display: flex;
  align-items: center;
  margin-bottom: 24rpx;
}

.score-item:last-child {
  margin-bottom: 0;
}

.score-name {
  font-size: 26rpx;
  color: #606266;
  width: 160rpx;
  flex-shrink: 0;
}

.score-bar-wrap {
  flex: 1;
  height: 16rpx;
  background: #f0f0f0;
  border-radius: 8rpx;
  margin: 0 20rpx;
  overflow: hidden;
}

.score-bar {
  height: 100%;
  background: linear-gradient(90deg, #4A90D9, #67C23A);
  border-radius: 8rpx;
}

.score-num {
  font-size: 28rpx;
  font-weight: bold;
  color: #4A90D9;
  width: 60rpx;
  text-align: right;
}

.suggestion-card {
  background: #fff;
  border-radius: 16rpx;
  padding: 24rpx;
}

.suggestion-text {
  font-size: 26rpx;
  color: #606266;
  line-height: 1.8;
  display: block;
  margin-bottom: 8rpx;
}

.btn-group {
  padding: 32rpx;
}

.btn-primary {
  background: #4A90D9;
  border-radius: 44rpx;
  height: 88rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-text {
  color: #fff;
  font-size: 30rpx;
  font-weight: bold;
}
</style>
