<template>
  <view class="grade-selector">
    <text class="label">{{ label }}</text>
    <view class="grade-list">
      <view
        v-for="grade in grades"
        :key="grade.value"
        :class="['grade-item', modelValue === grade.value ? 'active' : '']"
        @click="select(grade.value)"
      >
        <text class="grade-text">{{ grade.label }}</text>
      </view>
    </view>
  </view>
</template>

<script setup>
defineProps({
  modelValue: {
    type: String,
    default: '',
  },
  label: {
    type: String,
    default: '选择等级',
  },
})

const emit = defineEmits(['update:modelValue'])

const grades = [
  { label: '入门 A1', value: 'A1' },
  { label: '初级 A2', value: 'A2' },
  { label: '中级 B1', value: 'B1' },
  { label: '中高级 B2', value: 'B2' },
  { label: '高级 C1', value: 'C1' },
]

const select = (value) => {
  emit('update:modelValue', value)
}
</script>

<style scoped>
.grade-selector {
  padding: 16rpx 0;
}

.label {
  font-size: 28rpx;
  color: #333;
  font-weight: bold;
  display: block;
  margin-bottom: 16rpx;
}

.grade-list {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
}

.grade-item {
  padding: 16rpx 28rpx;
  border: 2rpx solid #dcdfe6;
  border-radius: 32rpx;
  background: #fff;
}

.grade-item.active {
  border-color: #4A90D9;
  background: #f0f5ff;
}

.grade-text {
  font-size: 26rpx;
  color: #606266;
}

.grade-item.active .grade-text {
  color: #4A90D9;
  font-weight: bold;
}
</style>
