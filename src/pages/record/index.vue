<template>
  <view class="page">
    <view class="stats-card">
      <view class="stat">
        <text class="stat-value">12</text>
        <text class="stat-label">累计天数</text>
      </view>
      <view class="stat-divider"></view>
      <view class="stat">
        <text class="stat-value">48</text>
        <text class="stat-label">对话次数</text>
      </view>
      <view class="stat-divider"></view>
      <view class="stat">
        <text class="stat-value">360</text>
        <text class="stat-label">学习单词</text>
      </view>
    </view>

    <!-- 切换标签 -->
    <view class="tab-bar">
      <view
        :class="['tab-item', activeTab === 'dialogue' ? 'active' : '']"
        @click="activeTab = 'dialogue'"
      >
        <text class="tab-text">对话记录</text>
      </view>
      <view
        :class="['tab-item', activeTab === 'exam' ? 'active' : '']"
        @click="activeTab = 'exam'"
      >
        <text class="tab-text">考试记录</text>
      </view>
      <view
        :class="['tab-item', activeTab === 'word' ? 'active' : '']"
        @click="activeTab = 'word'"
      >
        <text class="tab-text">单词记录</text>
      </view>
    </view>

    <!-- 记录列表 -->
    <view class="record-list">
      <view class="record-item" v-for="record in records" :key="record.id">
        <view class="record-icon-wrap">
          <text class="record-icon">{{ record.icon }}</text>
        </view>
        <view class="record-info">
          <text class="record-title">{{ record.title }}</text>
          <text class="record-time">{{ record.time }}</text>
        </view>
        <view class="record-score" v-if="record.score">
          <text class="record-score-text">{{ record.score }}分</text>
        </view>
      </view>

      <view v-if="records.length === 0" class="empty">
        <text class="empty-text">暂无学习记录</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const activeTab = ref('dialogue')

const records = ref([
  { id: 1, icon: '💬', title: '旅行出行 - 机场对话', time: '2026-03-19 10:30', score: 85 },
  { id: 2, icon: '💬', title: '餐厅点餐 - 西餐厅', time: '2026-03-18 15:20', score: 78 },
  { id: 3, icon: '📝', title: 'KET 口语模拟', time: '2026-03-17 09:00', score: 82 },
  { id: 4, icon: '💬', title: '职场办公 - 面试对话', time: '2026-03-16 14:10', score: 90 },
  { id: 5, icon: '📝', title: 'PET 口语模拟', time: '2026-03-15 11:30', score: 75 },
])
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #f8f8f8;
}

.stats-card {
  display: flex;
  background: linear-gradient(135deg, #4A90D9, #357ABD);
  padding: 40rpx 0;
  margin: 24rpx;
  border-radius: 16rpx;
}

.stat {
  flex: 1;
  text-align: center;
  color: #fff;
}

.stat-value {
  font-size: 44rpx;
  font-weight: bold;
  display: block;
}

.stat-label {
  font-size: 24rpx;
  opacity: 0.8;
  display: block;
  margin-top: 8rpx;
}

.stat-divider {
  width: 1rpx;
  background: rgba(255, 255, 255, 0.3);
}

.tab-bar {
  display: flex;
  background: #fff;
  padding: 0 24rpx;
  margin-bottom: 16rpx;
}

.tab-item {
  flex: 1;
  text-align: center;
  padding: 24rpx 0;
  position: relative;
}

.tab-item.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 25%;
  width: 50%;
  height: 4rpx;
  background: #4A90D9;
  border-radius: 2rpx;
}

.tab-text {
  font-size: 28rpx;
  color: #909399;
}

.tab-item.active .tab-text {
  color: #4A90D9;
  font-weight: bold;
}

.record-list {
  padding: 0 24rpx;
}

.record-item {
  display: flex;
  align-items: center;
  background: #fff;
  border-radius: 12rpx;
  padding: 24rpx;
  margin-bottom: 12rpx;
}

.record-icon-wrap {
  width: 64rpx;
  height: 64rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f0f5ff;
  border-radius: 12rpx;
  margin-right: 20rpx;
  flex-shrink: 0;
}

.record-icon {
  font-size: 32rpx;
}

.record-info {
  flex: 1;
}

.record-title {
  font-size: 28rpx;
  color: #333;
  display: block;
  margin-bottom: 6rpx;
}

.record-time {
  font-size: 24rpx;
  color: #c0c4cc;
  display: block;
}

.record-score-text {
  font-size: 30rpx;
  font-weight: bold;
  color: #4A90D9;
}

.empty {
  text-align: center;
  padding: 120rpx 0;
}

.empty-text {
  font-size: 28rpx;
  color: #c0c4cc;
}
</style>
