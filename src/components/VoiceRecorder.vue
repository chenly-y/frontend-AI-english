<template>
  <view class="voice-recorder">
    <view
      :class="['record-button', isRecording ? 'recording' : '']"
      @touchstart.prevent="startRecording"
      @touchend.prevent="stopRecording"
      @touchcancel.prevent="cancelRecording"
    >
      <text class="record-icon">🎙️</text>
    </view>
    <text class="record-status">{{ statusText }}</text>

    <view v-if="isRecording" class="wave-animation">
      <view class="wave-bar" v-for="i in 5" :key="i"></view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  disabled: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['start', 'stop', 'cancel', 'result'])

const isRecording = ref(false)

const statusText = computed(() => {
  if (props.disabled) return '录音不可用'
  if (isRecording.value) return '录音中，松开结束'
  return '按住录音'
})

const startRecording = () => {
  if (props.disabled) return
  isRecording.value = true
  emit('start')
}

const stopRecording = () => {
  if (!isRecording.value) return
  isRecording.value = false
  emit('stop')
}

const cancelRecording = () => {
  isRecording.value = false
  emit('cancel')
}
</script>

<style scoped>
.voice-recorder {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16rpx;
}

.record-button {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  background: #4A90D9;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4rpx 16rpx rgba(74, 144, 217, 0.3);
  transition: transform 0.2s, background 0.2s;
}

.record-button:active,
.record-button.recording {
  transform: scale(1.1);
  background: #F56C6C;
  box-shadow: 0 4rpx 20rpx rgba(245, 108, 108, 0.4);
}

.record-icon {
  font-size: 48rpx;
}

.record-status {
  font-size: 24rpx;
  color: #909399;
}

.wave-animation {
  display: flex;
  align-items: center;
  gap: 6rpx;
  height: 40rpx;
}

.wave-bar {
  width: 6rpx;
  height: 20rpx;
  background: #F56C6C;
  border-radius: 3rpx;
  animation: wave 0.6s ease-in-out infinite;
}

.wave-bar:nth-child(1) { animation-delay: 0s; }
.wave-bar:nth-child(2) { animation-delay: 0.1s; }
.wave-bar:nth-child(3) { animation-delay: 0.2s; }
.wave-bar:nth-child(4) { animation-delay: 0.3s; }
.wave-bar:nth-child(5) { animation-delay: 0.4s; }

@keyframes wave {
  0%, 100% { height: 10rpx; }
  50% { height: 36rpx; }
}
</style>
