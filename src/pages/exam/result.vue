<template>
  <view class="page">
    <view class="result-header">
      <text class="result-title">模拟成绩</text>
      <view class="result-score">
        <text class="score-number">78</text>
        <text class="score-total">/100</text>
      </view>
      <text class="result-level">等级: B1 (中级)</text>
    </view>

    <view class="section">
      <text class="section-title">各部分成绩</text>
      <view class="part-list">
        <view class="part-item" v-for="part in parts" :key="part.name">
          <view class="part-header">
            <text class="part-name">{{ part.name }}</text>
            <text class="part-score">{{ part.score }}分</text>
          </view>
          <view class="part-bar-bg">
            <view class="part-bar" :style="{ width: part.score + '%', background: part.color }"></view>
          </view>
        </view>
      </view>
    </view>

    <view class="section">
      <text class="section-title">AI评语</text>
      <view class="comment-card">
        <text class="comment-text">
          整体表现不错！在交际能力和语法运用方面有较好的表现。
          建议在词汇多样性和发音准确度方面继续加强练习。
          特别注意长元音和短元音的区分。
        </text>
      </view>
    </view>

    <view class="btn-group">
      <view class="btn-outline" @click="viewDetail">
        <text class="btn-outline-text">查看详情</text>
      </view>
      <view class="btn-primary" @click="retryExam">
        <text class="btn-primary-text">再次模拟</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const parts = ref([
  { name: '交际能力', score: 82, color: '#67C23A' },
  { name: '语法与词汇', score: 75, color: '#4A90D9' },
  { name: '发音', score: 70, color: '#E6A23C' },
  { name: '互动交流', score: 85, color: '#67C23A' },
])

const viewDetail = () => {
  uni.showToast({ title: '详情页开发中', icon: 'none' })
}

const retryExam = () => {
  uni.navigateBack()
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #f8f8f8;
  padding-bottom: 48rpx;
}

.result-header {
  background: linear-gradient(135deg, #4A90D9, #357ABD);
  padding: 48rpx 32rpx;
  text-align: center;
  color: #fff;
}

.result-title {
  font-size: 30rpx;
  opacity: 0.9;
  display: block;
  margin-bottom: 24rpx;
}

.result-score {
  display: inline-flex;
  align-items: baseline;
}

.score-number {
  font-size: 96rpx;
  font-weight: bold;
}

.score-total {
  font-size: 32rpx;
  opacity: 0.7;
}

.result-level {
  font-size: 28rpx;
  display: block;
  margin-top: 16rpx;
  opacity: 0.9;
}

.section {
  padding: 32rpx;
}

.section-title {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 20rpx;
}

.part-list {
  background: #fff;
  border-radius: 16rpx;
  padding: 24rpx;
}

.part-item {
  margin-bottom: 28rpx;
}

.part-item:last-child {
  margin-bottom: 0;
}

.part-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12rpx;
}

.part-name {
  font-size: 26rpx;
  color: #606266;
}

.part-score {
  font-size: 26rpx;
  color: #333;
  font-weight: bold;
}

.part-bar-bg {
  height: 12rpx;
  background: #f0f0f0;
  border-radius: 6rpx;
  overflow: hidden;
}

.part-bar {
  height: 100%;
  border-radius: 6rpx;
  transition: width 0.5s;
}

.comment-card {
  background: #fff;
  border-radius: 16rpx;
  padding: 28rpx;
}

.comment-text {
  font-size: 26rpx;
  color: #606266;
  line-height: 1.8;
}

.btn-group {
  padding: 0 32rpx;
  display: flex;
  gap: 24rpx;
}

.btn-outline {
  flex: 1;
  height: 88rpx;
  border: 2rpx solid #4A90D9;
  border-radius: 44rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-outline-text {
  color: #4A90D9;
  font-size: 28rpx;
}

.btn-primary {
  flex: 1;
  height: 88rpx;
  background: #4A90D9;
  border-radius: 44rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-primary-text {
  color: #fff;
  font-size: 28rpx;
  font-weight: bold;
}
</style>
