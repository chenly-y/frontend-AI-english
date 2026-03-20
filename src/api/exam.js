import { get, post } from './request'

export const getExamTypes = () => get('/exam/types')

export const startExam = (data) => post('/exam/start', data)

export const submitAnswer = (data) => post('/exam/answer', data)

export const getExamResult = (examId) => get(`/exam/${examId}/result`)
