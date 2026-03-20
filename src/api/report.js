import { get } from './request'

export const getReport = (reportId) => get(`/report/${reportId}`)

export const getReportList = (params) => get('/report/list', params)
