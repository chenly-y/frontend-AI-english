/**
 * Mock 拦截器 —— 根据请求 URL 匹配并返回模拟数据
 * 当后端未启动时，自动使用 mock 数据，前端页面可正常打开和交互
 */
import {
  mockUser,
  mockTopics,
  mockMessages,
  mockExamTypes,
  mockExamResult,
  mockWords,
  mockWordProgress,
  mockReviewPlan,
  mockReport,
  mockReportList,
  mockRecords,
  getRandomAiReply,
} from './data'

/** 包装成统一响应格式 */
function ok(data = null, message = 'success') {
  return { code: 200, message, data }
}

function okPage(list, total) {
  return ok({ list, total, pageNum: 1, pageSize: 20 })
}

/** 模拟网络延迟 150-400ms */
function delay() {
  return new Promise((resolve) => setTimeout(resolve, 150 + Math.random() * 250))
}

/** 自增 ID 生成 */
let _seqId = 1000

/**
 * 路由匹配表
 * key 支持 "METHOD url" 或正则
 * value 为 (data) => mockResponse 的函数
 */
const routes = [
  // ============ 用户/认证 ============
  {
    match: (method, url) => method === 'POST' && url.includes('/user/login'),
    handler: () => ok({ token: 'mock-jwt-token-' + Date.now(), userInfo: mockUser }),
  },
  {
    match: (method, url) => method === 'POST' && url.includes('/user/register'),
    handler: () => ok({ token: 'mock-jwt-token-' + Date.now(), userInfo: mockUser }),
  },
  {
    match: (method, url) => method === 'GET' && url.includes('/user/info'),
    handler: () => ok(mockUser),
  },
  {
    match: (method, url) => method === 'PUT' && url.includes('/user/profile'),
    handler: (data) => ok({ ...mockUser, ...data }),
  },
  {
    match: (method, url) => method === 'GET' && url.includes('/auth/info'),
    handler: () => ok(mockUser),
  },
  {
    match: (method, url) => method === 'POST' && url.includes('/auth/login'),
    handler: () => ok({ token: 'mock-jwt-token-' + Date.now(), userInfo: mockUser }),
  },
  {
    match: (method, url) => method === 'POST' && url.includes('/auth/register'),
    handler: () => ok({ token: 'mock-jwt-token-' + Date.now(), userInfo: mockUser }),
  },

  // ============ 对话 ============
  {
    match: (method, url) => method === 'GET' && url.includes('/dialogue/topics'),
    handler: () => ok(mockTopics),
  },
  {
    match: (method, url) => method === 'GET' && url.includes('/topics'),
    handler: () => ok(mockTopics),
  },
  {
    match: (method, url) => method === 'POST' && url.includes('/dialogue/start'),
    handler: (data) => ok({
      id: ++_seqId,
      userId: mockUser.id,
      topicId: data.topicId || 1,
      grade: data.grade || '五年级',
      status: 0,
      startTime: new Date().toISOString(),
      firstMessage: {
        id: ++_seqId,
        role: 'assistant',
        content: "Hello! Welcome to our English conversation. I'm your AI speaking partner. How are you doing today?",
        sequence: 1,
      },
    }),
  },
  {
    match: (method, url) => method === 'POST' && url.includes('/dialogue/message'),
    handler: (data) => ok({
      id: ++_seqId,
      dialogueId: data.dialogueId,
      role: 'assistant',
      content: getRandomAiReply(),
      sequence: (data.sequence || 0) + 1,
    }),
  },
  {
    match: (method, url) => method === 'POST' && /\/dialogue\/\d+\/end/.test(url),
    handler: () => ok({ status: 1, endTime: new Date().toISOString(), reportId: 1 }),
  },
  {
    match: (method, url) => method === 'GET' && url.includes('/dialogue/history'),
    handler: () => ok([
      { id: 1, topicId: 1, topicName: 'Daily Greetings', status: 1, startTime: '2026-03-19 10:15:00', endTime: '2026-03-19 10:30:00', messageCount: 12 },
      { id: 2, topicId: 2, topicName: 'At the Restaurant', status: 1, startTime: '2026-03-18 15:00:00', endTime: '2026-03-18 15:20:00', messageCount: 8 },
      { id: 3, topicId: 4, topicName: 'School Life', status: 1, startTime: '2026-03-17 08:45:00', endTime: '2026-03-17 09:03:00', messageCount: 10 },
    ]),
  },
  {
    match: (method, url) => method === 'GET' && /\/dialogue\/\d+\/history/.test(url),
    handler: () => ok(mockMessages),
  },

  // ============ 考试模拟 ============
  {
    match: (method, url) => method === 'GET' && url.includes('/exam/types'),
    handler: () => ok(mockExamTypes),
  },
  {
    match: (method, url) => method === 'POST' && url.includes('/exam/start'),
    handler: (data) => ok({
      id: ++_seqId,
      examType: data.examType || 'KET',
      startTime: new Date().toISOString(),
      firstQuestion: {
        id: 1,
        role: 'assistant',
        content: "Welcome to the speaking test. Let's begin. Can you tell me about yourself? What's your name and where do you come from?",
      },
    }),
  },
  {
    match: (method, url) => method === 'POST' && url.includes('/exam/answer'),
    handler: () => ok({
      id: ++_seqId,
      role: 'assistant',
      content: "That's very interesting! Now, I'd like to ask you about your daily routine. What do you usually do in the morning?",
      isLast: false,
    }),
  },
  {
    match: (method, url) => method === 'GET' && /\/exam\/\d+\/result/.test(url),
    handler: () => ok(mockExamResult),
  },

  // ============ 单词 ============
  {
    match: (method, url) => method === 'GET' && url.includes('/word/list'),
    handler: () => ok(mockWords),
  },
  {
    match: (method, url) => method === 'GET' && url.includes('/words') && url.includes('/review'),
    handler: () => ok(mockReviewPlan),
  },
  {
    match: (method, url) => method === 'GET' && url.includes('/word/review-plan'),
    handler: () => ok(mockReviewPlan),
  },
  {
    match: (method, url) => method === 'GET' && /\/word(s)?\/\d+/.test(url),
    handler: () => ok(mockWords[0]),
  },
  {
    match: (method, url) => method === 'GET' && url.includes('/words'),
    handler: () => ok(mockWords),
  },
  {
    match: (method, url) => method === 'POST' && url.includes('/word/progress'),
    handler: (data) => ok({ ...data, mastery: Math.min((data.mastery || 0) + 1, 5), reviewCount: (data.reviewCount || 0) + 1 }),
  },

  // ============ 报告 ============
  {
    match: (method, url) => method === 'GET' && url.includes('/report/list'),
    handler: () => ok(mockReportList),
  },
  {
    match: (method, url) => method === 'GET' && /\/report\/\d+/.test(url),
    handler: () => ok(mockReport),
  },

  // ============ 学习记录 ============
  {
    match: (method, url) => method === 'GET' && url.includes('/record'),
    handler: () => ok(mockRecords),
  },

  // ============ 健康检查 ============
  {
    match: (method, url) => url.includes('/health'),
    handler: () => ok('ok'),
  },
]

/**
 * 尝试匹配 mock 路由
 * @param {string} method 请求方法
 * @param {string} url    请求 URL
 * @param {object} data   请求体
 * @returns {Promise<object|null>} 匹配到则返回 mock 响应, 否则 null
 */
export async function tryMock(method, url, data) {
  const upperMethod = (method || 'GET').toUpperCase()
  for (const route of routes) {
    if (route.match(upperMethod, url)) {
      await delay()
      const result = route.handler(data || {})
      console.log(`[Mock] ${upperMethod} ${url}`, result)
      return result
    }
  }
  // 没有匹配到的路由也返回一个默认成功响应，避免报错
  await delay()
  console.warn(`[Mock] 未匹配的请求: ${upperMethod} ${url}，返回默认空响应`)
  return ok(null)
}
