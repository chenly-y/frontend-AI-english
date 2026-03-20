import { get, post, put } from './request'

export const getWordList = (params) => get('/word/list', params)

export const getWordDetail = (wordId) => get(`/word/${wordId}`)

export const updateProgress = (data) => post('/word/progress', data)

export const getReviewPlan = () => get('/word/review-plan')
