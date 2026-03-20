<template>
  <view class="page">
    <view class="progress-info">
      <text class="progress-text">{{ currentIndex + 1 }} / {{ words.length }}</text>
    </view>

    <!-- 闪卡区域 -->
    <view class="card-area" @click="flipCard">
      <view :class="['flash-card', flipped ? 'flipped' : '']">
        <view class="card-front">
          <text class="word-text">{{ currentWord.word }}</text>
          <text class="phonetic-text">{{ currentWord.phonetic }}</text>
          <text class="tap-hint">点击翻转</text>
        </view>
        <view class="card-back">
          <text class="meaning-text">{{ currentWord.meaning }}</text>
          <text class="example-label">例句：</text>
          <text class="example-text">{{ currentWord.example }}</text>
        </view>
      </view>
    </view>

    <!-- 操作按钮 -->
    <view class="action-row">
      <view class="action-btn forget-btn" @click="markForget">
        <text class="action-text">不认识</text>
      </view>
      <view class="action-btn know-btn" @click="markKnow">
        <text class="action-text">认识</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'

const currentIndex = ref(0)
const flipped = ref(false)

const words = ref([
  { word: 'accomplish', phonetic: '/əˈkɑːmplɪʃ/', meaning: 'v. 完成，实现', example: 'She accomplished her goal of running a marathon.' },
  { word: 'beneficial', phonetic: '/ˌbenɪˈfɪʃl/', meaning: 'adj. 有益的，有利的', example: 'Exercise is beneficial to your health.' },
  { word: 'contribute', phonetic: '/kənˈtrɪbjuːt/', meaning: 'v. 贡献，捐助', example: 'Everyone should contribute to the discussion.' },
  { word: 'demonstrate', phonetic: '/ˈdemənstreɪt/', meaning: 'v. 演示，证明', example: 'The teacher demonstrated how to solve the problem.' },
  { word: 'enthusiasm', phonetic: '/ɪnˈθjuːziæzəm/', meaning: 'n. 热情，热忱', example: 'She showed great enthusiasm for the project.' },
])

const currentWord = computed(() => words.value[currentIndex.value])

const flipCard = () => {
  flipped.value = !flipped.value
}

const markKnow = () => {
  nextWord()
}

const markForget = () => {
  nextWord()
}

const nextWord = () => {
  flipped.value = false
  if (currentIndex.value < words.value.length - 1) {
    currentIndex.value++
  } else {
    uni.showToast({ title: '本组单词已学完', icon: 'success' })
  }
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #f8f8f8;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 32rpx;
}

.progress-info {
  margin-bottom: 32rpx;
}

.progress-text {
  font-size: 28rpx;
  color: #909399;
}

.card-area {
  width: 85%;
  height: 500rpx;
  perspective: 1000rpx;
  margin-bottom: 48rpx;
}

.flash-card {
  width: 100%;
  height: 100%;
  position: relative;
  transition: transform 0.5s;
  transform-style: preserve-3d;
}

.flash-card.flipped {
  transform: rotateY(180deg);
}

.card-front,
.card-back {
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  background: #fff;
  border-radius: 24rpx;
  box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40rpx;
  box-sizing: border-box;
}

.card-back {
  transform: rotateY(180deg);
}

.word-text {
  font-size: 52rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 16rpx;
}

.phonetic-text {
  font-size: 28rpx;
  color: #909399;
  display: block;
  margin-bottom: 32rpx;
}

.tap-hint {
  font-size: 24rpx;
  color: #c0c4cc;
  display: block;
}

.meaning-text {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 32rpx;
  text-align: center;
}

.example-label {
  font-size: 24rpx;
  color: #909399;
  display: block;
  margin-bottom: 8rpx;
}

.example-text {
  font-size: 26rpx;
  color: #606266;
  line-height: 1.6;
  text-align: center;
  display: block;
}

.action-row {
  display: flex;
  gap: 40rpx;
  width: 80%;
}

.action-btn {
  flex: 1;
  height: 88rpx;
  border-radius: 44rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.forget-btn {
  background: #F56C6C;
}

.know-btn {
  background: #67C23A;
}

.action-text {
  color: #fff;
  font-size: 30rpx;
  font-weight: bold;
}
</style>
