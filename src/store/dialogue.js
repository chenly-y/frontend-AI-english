import { defineStore } from 'pinia'
import {
  getTopics as getTopicsApi,
  startDialogue as startDialogueApi,
  sendMessage as sendMessageApi,
} from '../api/dialogue'

export const useDialogueStore = defineStore('dialogue', {
  state: () => ({
    currentDialogue: null,
    messages: [],
    topics: [],
  }),

  actions: {
    async loadTopics() {
      const res = await getTopicsApi()
      this.topics = res.data || []
      return this.topics
    },

    async startDialogue(topicId) {
      const res = await startDialogueApi({ topicId })
      this.currentDialogue = res.data
      this.messages = []
      return res.data
    },

    addMessage(message) {
      this.messages.push({
        id: Date.now(),
        timestamp: new Date().toISOString(),
        ...message,
      })
    },

    async sendMessage(content) {
      this.addMessage({ role: 'user', content })
      const res = await sendMessageApi({
        dialogueId: this.currentDialogue?.id,
        content,
      })
      if (res.data) {
        this.addMessage({ role: 'ai', content: res.data.reply })
      }
      return res.data
    },

    clearDialogue() {
      this.currentDialogue = null
      this.messages = []
    },
  },
})
