<template>
  <view class="flashcard-wrap" @click="flip">
    <view :class="['flashcard', flipped ? 'flipped' : '']">
      <view class="card-face card-front">
        <text class="front-word">{{ word }}</text>
        <text class="front-phonetic" v-if="phonetic">{{ phonetic }}</text>
        <text class="front-hint">点击查看释义</text>
      </view>
      <view class="card-face card-back">
        <text class="back-meaning">{{ meaning }}</text>
        <text class="back-example" v-if="example">{{ example }}</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  word: {
    type: String,
    required: true,
  },
  phonetic: {
    type: String,
    default: '',
  },
  meaning: {
    type: String,
    required: true,
  },
  example: {
    type: String,
    default: '',
  },
})

const flipped = ref(false)

const flip = () => {
  flipped.value = !flipped.value
}

const reset = () => {
  flipped.value = false
}

defineExpose({ reset })
</script>

<style scoped>
.flashcard-wrap {
  width: 100%;
  height: 440rpx;
  perspective: 1000rpx;
}

.flashcard {
  width: 100%;
  height: 100%;
  position: relative;
  transition: transform 0.5s;
  transform-style: preserve-3d;
}

.flashcard.flipped {
  transform: rotateY(180deg);
}

.card-face {
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  border-radius: 24rpx;
  box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40rpx;
  box-sizing: border-box;
}

.card-front {
  background: #fff;
}

.card-back {
  background: #f0f5ff;
  transform: rotateY(180deg);
}

.front-word {
  font-size: 52rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 12rpx;
}

.front-phonetic {
  font-size: 28rpx;
  color: #909399;
  display: block;
  margin-bottom: 24rpx;
}

.front-hint {
  font-size: 24rpx;
  color: #c0c4cc;
  display: block;
}

.back-meaning {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 24rpx;
  text-align: center;
}

.back-example {
  font-size: 26rpx;
  color: #606266;
  line-height: 1.6;
  text-align: center;
  display: block;
}
</style>
