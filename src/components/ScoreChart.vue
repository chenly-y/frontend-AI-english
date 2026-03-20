<template>
  <view class="score-chart">
    <text class="chart-title">{{ title }}</text>
    <view class="chart-body">
      <view class="bar-item" v-for="item in data" :key="item.label">
        <text class="bar-label">{{ item.label }}</text>
        <view class="bar-track">
          <view
            class="bar-fill"
            :style="{ width: item.value + '%', background: item.color || '#4A90D9' }"
          ></view>
        </view>
        <text class="bar-value">{{ item.value }}</text>
      </view>
    </view>
  </view>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: '评分详情',
  },
  data: {
    type: Array,
    default: () => [
      { label: '发音', value: 80, color: '#4A90D9' },
      { label: '语法', value: 75, color: '#67C23A' },
      { label: '词汇', value: 70, color: '#E6A23C' },
      { label: '流畅度', value: 85, color: '#4A90D9' },
    ],
  },
})
</script>

<style scoped>
.score-chart {
  background: #fff;
  border-radius: 16rpx;
  padding: 28rpx;
}

.chart-title {
  font-size: 28rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 24rpx;
}

.bar-item {
  display: flex;
  align-items: center;
  margin-bottom: 20rpx;
}

.bar-item:last-child {
  margin-bottom: 0;
}

.bar-label {
  font-size: 24rpx;
  color: #606266;
  width: 100rpx;
  flex-shrink: 0;
}

.bar-track {
  flex: 1;
  height: 14rpx;
  background: #f0f0f0;
  border-radius: 7rpx;
  margin: 0 16rpx;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  border-radius: 7rpx;
  transition: width 0.5s ease;
}

.bar-value {
  font-size: 26rpx;
  color: #333;
  font-weight: bold;
  width: 60rpx;
  text-align: right;
}
</style>
