<template>
  <view class="page">
    <!-- 用户信息 -->
    <view class="profile-header">
      <view class="avatar">
        <text class="avatar-text">U</text>
      </view>
      <text class="username">未登录</text>
      <text class="user-desc">点击登录，开始你的英语学习之旅</text>
    </view>

    <!-- 学习统计 -->
    <view class="stats-row">
      <view class="stat-item">
        <text class="stat-value">0</text>
        <text class="stat-label">连续打卡</text>
      </view>
      <view class="stat-item">
        <text class="stat-value">0</text>
        <text class="stat-label">学习时长</text>
      </view>
      <view class="stat-item">
        <text class="stat-value">0</text>
        <text class="stat-label">掌握单词</text>
      </view>
      <view class="stat-item">
        <text class="stat-value">0</text>
        <text class="stat-label">完成对话</text>
      </view>
    </view>

    <!-- 菜单列表 -->
    <view class="menu-group">
      <view class="menu-item" @click="navigateTo('/pages/record/index')">
        <text class="menu-icon">📊</text>
        <text class="menu-text">学习记录</text>
        <text class="menu-arrow">></text>
      </view>
      <view class="menu-item">
        <text class="menu-icon">🎯</text>
        <text class="menu-text">学习目标</text>
        <text class="menu-arrow">></text>
      </view>
      <view class="menu-item">
        <text class="menu-icon">📖</text>
        <text class="menu-text">我的词库</text>
        <text class="menu-arrow">></text>
      </view>
    </view>

    <view class="menu-group">
      <view class="menu-item">
        <text class="menu-icon">⚙️</text>
        <text class="menu-text">设置</text>
        <text class="menu-arrow">></text>
      </view>
      <view class="menu-item">
        <text class="menu-icon">💬</text>
        <text class="menu-text">意见反馈</text>
        <text class="menu-arrow">></text>
      </view>
      <view class="menu-item">
        <text class="menu-icon">ℹ️</text>
        <text class="menu-text">关于我们</text>
        <text class="menu-arrow">></text>
      </view>
    </view>

    <view class="login-btn" @click="goLogin">
      <text class="login-text">登录 / 注册</text>
    </view>
  </view>
</template>

<script setup>
const navigateTo = (url) => {
  uni.navigateTo({ url })
}

const goLogin = () => {
  uni.navigateTo({ url: '/pages/login/index' })
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #f8f8f8;
}

.profile-header {
  background: linear-gradient(135deg, #4A90D9, #357ABD);
  padding: 60rpx 32rpx 48rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #fff;
}

.avatar {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16rpx;
}

.avatar-text {
  font-size: 48rpx;
  font-weight: bold;
  color: #fff;
}

.username {
  font-size: 34rpx;
  font-weight: bold;
  display: block;
  margin-bottom: 8rpx;
}

.user-desc {
  font-size: 24rpx;
  opacity: 0.8;
  display: block;
}

.stats-row {
  display: flex;
  background: #fff;
  margin: -20rpx 24rpx 24rpx;
  border-radius: 16rpx;
  padding: 28rpx 0;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
  position: relative;
}

.stat-item {
  flex: 1;
  text-align: center;
}

.stat-value {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
  display: block;
}

.stat-label {
  font-size: 22rpx;
  color: #909399;
  display: block;
  margin-top: 6rpx;
}

.menu-group {
  background: #fff;
  margin: 0 24rpx 24rpx;
  border-radius: 16rpx;
  overflow: hidden;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 28rpx 24rpx;
  border-bottom: 1rpx solid #f5f5f5;
}

.menu-item:last-child {
  border-bottom: none;
}

.menu-icon {
  font-size: 32rpx;
  margin-right: 20rpx;
}

.menu-text {
  flex: 1;
  font-size: 28rpx;
  color: #333;
}

.menu-arrow {
  font-size: 28rpx;
  color: #c0c4cc;
}

.login-btn {
  margin: 32rpx 24rpx;
  height: 88rpx;
  background: #4A90D9;
  border-radius: 44rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.login-text {
  color: #fff;
  font-size: 30rpx;
  font-weight: bold;
}
</style>
