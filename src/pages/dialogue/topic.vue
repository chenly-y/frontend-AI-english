<template>
  <view class="page">
    <view class="header">
      <text class="header-title">选择对话主题</text>
      <text class="header-desc">选择一个你感兴趣的话题，开始AI口语练习</text>
    </view>

    <view class="topic-list">
      <view
        class="topic-card"
        v-for="topic in topics"
        :key="topic.id"
        @click="selectTopic(topic)"
      >
        <view class="topic-icon-wrap">
          <text class="topic-icon">{{ topic.icon }}</text>
        </view>
        <view class="topic-info">
          <text class="topic-name">{{ topic.name }}</text>
          <text class="topic-desc">{{ topic.description }}</text>
        </view>
        <view class="topic-level">
          <text class="level-tag">{{ topic.level }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getTopics } from '../../api/dialogue'

const iconMap = { '日常交际': '💬', '校园生活': '🎓', '家庭生活': '🏠', '旅行出行': '🛫', '兴趣爱好': '🎯' }
const levelMap = { 1: '初级', 2: '初级', 3: '中级', 4: '中高级', 5: '高级' }

const topics = ref([])

onMounted(async () => {
  const res = await getTopics()
  topics.value = (res.data || []).map(t => ({
    ...t,
    icon: iconMap[t.category] || '💬',
    level: levelMap[t.difficulty] || '初级',
  }))
})

const selectTopic = (topic) => {
  uni.navigateTo({
    url: `/pages/dialogue/chat?topicId=${topic.id}&topicName=${topic.name}`,
  })
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background-color: #f8f8f8;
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

.topic-list {
  padding: 0 24rpx;
}

.topic-card {
  display: flex;
  align-items: center;
  background: #fff;
  border-radius: 16rpx;
  padding: 28rpx 24rpx;
  margin-bottom: 16rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.04);
}

.topic-icon-wrap {
  width: 80rpx;
  height: 80rpx;
  background: #f0f5ff;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 24rpx;
  flex-shrink: 0;
}

.topic-icon {
  font-size: 40rpx;
}

.topic-info {
  flex: 1;
}

.topic-name {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 6rpx;
}

.topic-desc {
  font-size: 24rpx;
  color: #909399;
  display: block;
}

.level-tag {
  font-size: 22rpx;
  color: #4A90D9;
  background: #f0f5ff;
  padding: 6rpx 16rpx;
  border-radius: 20rpx;
}
</style>
