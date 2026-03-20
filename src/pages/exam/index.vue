<template>
  <view class="page">
    <view class="header">
      <text class="header-title">考试模拟</text>
      <text class="header-desc">选择考试类型，进行口语模拟练习</text>
    </view>

    <view class="exam-list">
      <view class="exam-card" v-for="exam in examTypes" :key="exam.id" @click="startExam(exam)">
        <view class="exam-badge" :style="{ background: exam.color }">
          <text class="exam-badge-text">{{ exam.tag }}</text>
        </view>
        <text class="exam-name">{{ exam.name }}</text>
        <text class="exam-desc">{{ exam.description }}</text>
        <view class="exam-info">
          <text class="exam-detail">时长: {{ exam.duration }}分钟</text>
          <text class="exam-detail">难度: {{ exam.difficulty }}</text>
        </view>
        <view class="exam-btn">
          <text class="exam-btn-text">开始模拟</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const examTypes = ref([
  {
    id: 1,
    name: 'KET 口语模拟',
    tag: 'KET',
    description: 'A2 Key 剑桥通用英语初级考试口语部分模拟',
    duration: 8,
    difficulty: '初级',
    color: '#67C23A',
  },
  {
    id: 2,
    name: 'PET 口语模拟',
    tag: 'PET',
    description: 'B1 Preliminary 剑桥通用英语中级考试口语部分模拟',
    duration: 12,
    difficulty: '中级',
    color: '#E6A23C',
  },
  {
    id: 3,
    name: 'FCE 口语模拟',
    tag: 'FCE',
    description: 'B2 First 剑桥通用英语高级考试口语部分模拟',
    duration: 14,
    difficulty: '高级',
    color: '#F56C6C',
  },
])

const startExam = (exam) => {
  uni.navigateTo({
    url: `/pages/exam/mock?examId=${exam.id}&examName=${exam.name}`,
  })
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #f8f8f8;
}

.header {
  padding: 32rpx;
  background: #fff;
  margin-bottom: 16rpx;
}

.header-title {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 8rpx;
}

.header-desc {
  font-size: 26rpx;
  color: #909399;
  display: block;
}

.exam-list {
  padding: 0 24rpx;
}

.exam-card {
  background: #fff;
  border-radius: 16rpx;
  padding: 32rpx;
  margin-bottom: 24rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.06);
  position: relative;
  overflow: hidden;
}

.exam-badge {
  display: inline-block;
  padding: 6rpx 20rpx;
  border-radius: 8rpx;
  margin-bottom: 16rpx;
}

.exam-badge-text {
  color: #fff;
  font-size: 24rpx;
  font-weight: bold;
}

.exam-name {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 12rpx;
}

.exam-desc {
  font-size: 26rpx;
  color: #909399;
  display: block;
  margin-bottom: 20rpx;
  line-height: 1.5;
}

.exam-info {
  display: flex;
  gap: 32rpx;
  margin-bottom: 24rpx;
}

.exam-detail {
  font-size: 24rpx;
  color: #606266;
}

.exam-btn {
  background: #4A90D9;
  border-radius: 40rpx;
  padding: 16rpx 0;
  text-align: center;
}

.exam-btn-text {
  color: #fff;
  font-size: 28rpx;
  font-weight: bold;
}
</style>
