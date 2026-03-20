<template>
  <view class="page">
    <view class="logo-area">
      <view class="logo">
        <text class="logo-text">EN</text>
      </view>
      <text class="app-name">英语口语智能体</text>
      <text class="app-desc">AI驱动的英语口语练习助手</text>
    </view>

    <view class="form">
      <view class="form-item">
        <input
          class="form-input"
          v-model="username"
          placeholder="请输入手机号/邮箱"
          type="text"
        />
      </view>
      <view class="form-item">
        <input
          class="form-input"
          v-model="password"
          placeholder="请输入密码"
          type="password"
        />
      </view>

      <view class="form-actions">
        <text class="link" @click="forgotPassword">忘记密码？</text>
      </view>

      <view class="login-btn" @click="handleLogin">
        <text class="login-btn-text">登 录</text>
      </view>

      <view class="register-row">
        <text class="register-text">还没有账号？</text>
        <text class="register-link" @click="goRegister">立即注册</text>
      </view>
    </view>

    <view class="third-party">
      <text class="divider-text">其他登录方式</text>
      <view class="third-icons">
        <view class="third-icon">
          <text class="icon-text">微信</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { useUserStore } from '../../store/user'

const userStore = useUserStore()
const username = ref('')
const password = ref('')

const handleLogin = async () => {
  if (!username.value || !password.value) {
    uni.showToast({ title: '请填写完整信息', icon: 'none' })
    return
  }
  uni.showLoading({ title: '登录中...' })
  try {
    await userStore.login({ username: username.value, password: password.value })
    uni.hideLoading()
    uni.showToast({ title: '登录成功', icon: 'success' })
    setTimeout(() => {
      uni.switchTab({ url: '/pages/index/index' })
    }, 1000)
  } catch {
    uni.hideLoading()
    uni.showToast({ title: '登录失败，请重试', icon: 'none' })
  }
}

const forgotPassword = () => {
  uni.showToast({ title: '功能开发中', icon: 'none' })
}

const goRegister = () => {
  uni.showToast({ title: '功能开发中', icon: 'none' })
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #fff;
  padding: 0 48rpx;
}

.logo-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 100rpx 0 60rpx;
}

.logo {
  width: 120rpx;
  height: 120rpx;
  border-radius: 24rpx;
  background: linear-gradient(135deg, #4A90D9, #67C23A);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 24rpx;
}

.logo-text {
  font-size: 48rpx;
  font-weight: bold;
  color: #fff;
}

.app-name {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 8rpx;
}

.app-desc {
  font-size: 26rpx;
  color: #909399;
  display: block;
}

.form {
  margin-top: 48rpx;
}

.form-item {
  margin-bottom: 28rpx;
}

.form-input {
  height: 96rpx;
  background: #f5f7fa;
  border-radius: 16rpx;
  padding: 0 28rpx;
  font-size: 28rpx;
  color: #333;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 40rpx;
}

.link {
  font-size: 26rpx;
  color: #4A90D9;
}

.login-btn {
  height: 96rpx;
  background: #4A90D9;
  border-radius: 48rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 32rpx;
}

.login-btn-text {
  color: #fff;
  font-size: 32rpx;
  font-weight: bold;
}

.register-row {
  display: flex;
  justify-content: center;
  gap: 8rpx;
}

.register-text {
  font-size: 26rpx;
  color: #909399;
}

.register-link {
  font-size: 26rpx;
  color: #4A90D9;
}

.third-party {
  margin-top: 80rpx;
  text-align: center;
}

.divider-text {
  font-size: 24rpx;
  color: #c0c4cc;
  display: block;
  margin-bottom: 32rpx;
}

.third-icons {
  display: flex;
  justify-content: center;
}

.third-icon {
  width: 88rpx;
  height: 88rpx;
  border-radius: 50%;
  background: #f5f7fa;
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon-text {
  font-size: 24rpx;
  color: #67C23A;
}
</style>
