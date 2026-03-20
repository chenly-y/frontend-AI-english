<template>
  <view class="page">
    <!-- 关卡信息 -->
    <view class="level-bar">
      <text class="level-text">第 {{ level }} 关</text>
      <view class="hearts">
        <text v-for="i in 3" :key="i" class="heart">{{ i <= lives ? '❤️' : '🤍' }}</text>
      </view>
      <text class="score-text">{{ score }}分</text>
    </view>

    <!-- 单词提示 -->
    <view class="hint-area">
      <text class="hint-meaning">{{ currentWord.meaning }}</text>
      <view class="audio-btn">
        <text class="audio-icon">🔊</text>
        <text class="audio-text">听发音</text>
      </view>
    </view>

    <!-- 拼写区 -->
    <view class="spell-area">
      <view class="letter-slots">
        <view
          class="letter-slot"
          v-for="(letter, index) in answerSlots"
          :key="index"
        >
          <text class="slot-letter">{{ letter }}</text>
        </view>
      </view>
    </view>

    <!-- 字母键盘 -->
    <view class="keyboard">
      <view
        class="key"
        v-for="letter in shuffledLetters"
        :key="letter.id"
        :class="{ 'key-used': letter.used }"
        @click="selectLetter(letter)"
      >
        <text class="key-text">{{ letter.char }}</text>
      </view>
    </view>

    <!-- 操作按钮 -->
    <view class="control-row">
      <view class="control-btn" @click="clearAnswer">
        <text class="control-text">清除</text>
      </view>
      <view class="control-btn primary" @click="submitAnswer">
        <text class="control-text">确认</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'

const level = ref(1)
const lives = ref(3)
const score = ref(0)

const currentWord = ref({
  word: 'apple',
  meaning: 'n. 苹果',
})

const answerSlots = ref([])

const shuffledLetters = ref(
  'apleqbm'.split('').map((char, i) => ({
    id: i,
    char: char.toUpperCase(),
    used: false,
  }))
)

const selectLetter = (letter) => {
  if (letter.used) return
  letter.used = true
  answerSlots.value.push(letter.char)
}

const clearAnswer = () => {
  answerSlots.value = []
  shuffledLetters.value.forEach((l) => (l.used = false))
}

const submitAnswer = () => {
  const answer = answerSlots.value.join('').toLowerCase()
  if (answer === currentWord.value.word) {
    score.value += 10
    uni.showToast({ title: '回答正确！', icon: 'success' })
  } else {
    lives.value--
    uni.showToast({ title: '再想想~', icon: 'none' })
  }
  clearAnswer()
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #f8f8f8;
  padding: 24rpx;
}

.level-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  padding: 20rpx 28rpx;
  border-radius: 16rpx;
  margin-bottom: 32rpx;
}

.level-text {
  font-size: 28rpx;
  font-weight: bold;
  color: #333;
}

.hearts {
  display: flex;
  gap: 8rpx;
}

.heart {
  font-size: 32rpx;
}

.score-text {
  font-size: 28rpx;
  font-weight: bold;
  color: #4A90D9;
}

.hint-area {
  background: #fff;
  border-radius: 16rpx;
  padding: 40rpx;
  text-align: center;
  margin-bottom: 32rpx;
}

.hint-meaning {
  font-size: 36rpx;
  color: #333;
  font-weight: bold;
  display: block;
  margin-bottom: 20rpx;
}

.audio-btn {
  display: inline-flex;
  align-items: center;
  gap: 8rpx;
  padding: 12rpx 28rpx;
  background: #f0f5ff;
  border-radius: 24rpx;
}

.audio-icon {
  font-size: 28rpx;
}

.audio-text {
  font-size: 24rpx;
  color: #4A90D9;
}

.spell-area {
  margin-bottom: 32rpx;
}

.letter-slots {
  display: flex;
  justify-content: center;
  gap: 16rpx;
  flex-wrap: wrap;
}

.letter-slot {
  width: 72rpx;
  height: 72rpx;
  border-bottom: 4rpx solid #4A90D9;
  display: flex;
  align-items: center;
  justify-content: center;
}

.slot-letter {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
}

.keyboard {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 16rpx;
  margin-bottom: 32rpx;
}

.key {
  width: 80rpx;
  height: 80rpx;
  background: #fff;
  border-radius: 12rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.08);
}

.key-used {
  opacity: 0.3;
}

.key-text {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.control-row {
  display: flex;
  gap: 24rpx;
}

.control-btn {
  flex: 1;
  height: 80rpx;
  background: #fff;
  border-radius: 40rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2rpx solid #dcdfe6;
}

.control-btn.primary {
  background: #4A90D9;
  border-color: #4A90D9;
}

.control-btn.primary .control-text {
  color: #fff;
}

.control-text {
  font-size: 28rpx;
  color: #606266;
  font-weight: bold;
}
</style>
