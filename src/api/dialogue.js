import { get, post } from './request'

export const getTopics = (params) => get('/dialogue/topics', params)

export const startDialogue = (data) => post('/dialogue/start', data)

export const sendMessage = (data) => post('/dialogue/message', data)

export const endDialogue = (dialogueId) => post(`/dialogue/${dialogueId}/end`)

export const getDialogueHistory = (dialogueId) => get(`/dialogue/${dialogueId}/history`)
