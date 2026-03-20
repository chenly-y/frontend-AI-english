/**
 * Mock 数据 —— 后端未启动时前端使用的模拟数据
 */

// 用户数据
export const mockUser = {
  id: 1001,
  username: 'demo',
  nickname: '小明同学',
  avatar: '',
  grade: '五年级',
  phone: '138****8888',
  createTime: '2026-01-15 10:00:00',
}

// 对话主题
export const mockTopics = [
  { id: 1, name: 'Daily Greetings', category: '日常交际', difficulty: 1, description: '学习日常打招呼和问候语', coverImage: '', sortOrder: 1 },
  { id: 2, name: 'At the Restaurant', category: '日常交际', difficulty: 2, description: '在餐厅点餐和用餐对话', coverImage: '', sortOrder: 2 },
  { id: 3, name: 'Shopping', category: '日常交际', difficulty: 2, description: '购物场景英语对话', coverImage: '', sortOrder: 3 },
  { id: 4, name: 'School Life', category: '校园生活', difficulty: 1, description: '课堂和校园日常交流', coverImage: '', sortOrder: 4 },
  { id: 5, name: 'My Family', category: '家庭生活', difficulty: 1, description: '介绍和谈论家庭成员', coverImage: '', sortOrder: 5 },
  { id: 6, name: 'Travel Plans', category: '旅行出行', difficulty: 3, description: '讨论旅行计划和目的地', coverImage: '', sortOrder: 6 },
  { id: 7, name: 'Sports & Hobbies', category: '兴趣爱好', difficulty: 2, description: '谈论运动和业余爱好', coverImage: '', sortOrder: 7 },
  { id: 8, name: 'Weather Talk', category: '日常交际', difficulty: 1, description: '关于天气的日常聊天', coverImage: '', sortOrder: 8 },
]

// 对话消息
export const mockMessages = [
  { id: 1, dialogueId: 1, role: 'assistant', content: 'Hello! Nice to meet you. How are you today?', audioUrl: '', duration: 3, sequence: 1 },
  { id: 2, dialogueId: 1, role: 'user', content: "Hi! I'm fine, thank you. And you?", audioUrl: '', duration: 2, sequence: 2 },
  { id: 3, dialogueId: 1, role: 'assistant', content: "I'm doing great! What's your name?", audioUrl: '', duration: 3, sequence: 3 },
]

// AI 回复模板
const aiReplies = [
  "That's a great answer! Let me ask you another question. What do you usually do on weekends?",
  "Very good! Your pronunciation is improving. Can you tell me more about that?",
  "Excellent! I like your response. Now, let's try a more challenging topic.",
  "Good job! You're making great progress. How would you describe your favorite food?",
  "Well done! Let's continue our conversation. What subjects do you like at school?",
  "Nice! Your English is getting better every day. Tell me about your best friend.",
]

// 考试类型
export const mockExamTypes = [
  { id: 'KET', name: 'KET', fullName: 'Key English Test', description: 'A2级别，基础英语能力测试', totalScore: 150 },
  { id: 'PET', name: 'PET', fullName: 'Preliminary English Test', description: 'B1级别，中级英语能力测试', totalScore: 170 },
  { id: 'FCE', name: 'FCE', fullName: 'First Certificate in English', description: 'B2级别，中高级英语能力测试', totalScore: 190 },
]

// 考试记录
export const mockExamResult = {
  id: 1,
  userId: 1001,
  examType: 'KET',
  score: 128.5,
  totalScore: 150,
  startTime: '2026-03-19 14:00:00',
  endTime: '2026-03-19 14:35:00',
  detail: {
    pronunciation: { score: 85, comment: '发音整体良好，注意 th 音的发音' },
    fluency: { score: 78, comment: '流利度不错，可以减少停顿' },
    grammar: { score: 90, comment: '语法掌握较好' },
    vocabulary: { score: 82, comment: '词汇量达标，可以尝试更多高级词汇' },
  },
}

// 单词数据
export const mockWords = [
  { id: 1, word: 'apple', phonetic: '/ˈæp.əl/', meaning: '苹果', phonicsGroup: 'a-e', grade: '三年级', audioUrl: '', exampleSentence: 'I eat an apple every day.' },
  { id: 2, word: 'banana', phonetic: '/bəˈnɑː.nə/', meaning: '香蕉', phonicsGroup: 'a', grade: '三年级', audioUrl: '', exampleSentence: 'She likes bananas.' },
  { id: 3, word: 'cat', phonetic: '/kæt/', meaning: '猫', phonicsGroup: 'a', grade: '三年级', audioUrl: '', exampleSentence: 'The cat is sleeping.' },
  { id: 4, word: 'dog', phonetic: '/dɒɡ/', meaning: '狗', phonicsGroup: 'o', grade: '三年级', audioUrl: '', exampleSentence: 'I have a pet dog.' },
  { id: 5, word: 'elephant', phonetic: '/ˈel.ɪ.fənt/', meaning: '大象', phonicsGroup: 'e', grade: '四年级', audioUrl: '', exampleSentence: 'The elephant is very big.' },
  { id: 6, word: 'flower', phonetic: '/flaʊər/', meaning: '花', phonicsGroup: 'ow', grade: '四年级', audioUrl: '', exampleSentence: 'The flowers are beautiful.' },
  { id: 7, word: 'guitar', phonetic: '/ɡɪˈtɑːr/', meaning: '吉他', phonicsGroup: 'ar', grade: '五年级', audioUrl: '', exampleSentence: 'He plays the guitar well.' },
  { id: 8, word: 'happy', phonetic: '/ˈhæp.i/', meaning: '开心的', phonicsGroup: 'a', grade: '三年级', audioUrl: '', exampleSentence: 'I am very happy today.' },
  { id: 9, word: 'island', phonetic: '/ˈaɪ.lənd/', meaning: '岛屿', phonicsGroup: 'i', grade: '五年级', audioUrl: '', exampleSentence: 'We visited a small island.' },
  { id: 10, word: 'jump', phonetic: '/dʒʌmp/', meaning: '跳', phonicsGroup: 'u', grade: '三年级', audioUrl: '', exampleSentence: 'The rabbit can jump high.' },
  { id: 11, word: 'kitchen', phonetic: '/ˈkɪtʃ.ɪn/', meaning: '厨房', phonicsGroup: 'i', grade: '四年级', audioUrl: '', exampleSentence: 'Mom is cooking in the kitchen.' },
  { id: 12, word: 'library', phonetic: '/ˈlaɪ.brər.i/', meaning: '图书馆', phonicsGroup: 'i-e', grade: '五年级', audioUrl: '', exampleSentence: 'I go to the library every week.' },
]

// 单词学习进度
export const mockWordProgress = [
  { id: 1, userId: 1001, wordId: 1, mastery: 4, reviewCount: 5, nextReviewTime: '2026-03-20 09:00:00' },
  { id: 2, userId: 1001, wordId: 2, mastery: 3, reviewCount: 3, nextReviewTime: '2026-03-19 15:00:00' },
  { id: 3, userId: 1001, wordId: 3, mastery: 5, reviewCount: 8, nextReviewTime: '2026-03-25 09:00:00' },
  { id: 4, userId: 1001, wordId: 4, mastery: 2, reviewCount: 2, nextReviewTime: '2026-03-19 18:00:00' },
  { id: 5, userId: 1001, wordId: 5, mastery: 1, reviewCount: 1, nextReviewTime: '2026-03-19 12:00:00' },
]

// 复习计划
export const mockReviewPlan = {
  todayCount: 8,
  totalLearned: 45,
  totalWords: 200,
  masteredCount: 20,
  reviewList: [
    { wordId: 2, word: 'banana', meaning: '香蕉', mastery: 3, nextReviewTime: '2026-03-19 15:00:00' },
    { wordId: 4, word: 'dog', meaning: '狗', mastery: 2, nextReviewTime: '2026-03-19 18:00:00' },
    { wordId: 5, word: 'elephant', meaning: '大象', mastery: 1, nextReviewTime: '2026-03-19 12:00:00' },
  ],
}

// 对话报告
export const mockReport = {
  id: 1,
  dialogueId: 1,
  userId: 1001,
  pronunciation: 85.5,
  fluency: 78.0,
  grammar: 90.0,
  vocabulary: 82.5,
  overallScore: 84.0,
  suggestion: '整体表现不错！建议多练习 th、r 等辅音的发音，增加日常口语中高级词汇的使用频率，注意连读和语调的自然度。',
  detail: {
    strengths: ['语法结构准确', '回答积极主动', '基本词汇运用恰当'],
    weaknesses: ['部分辅音发音不够准确', '语速偶尔偏慢', '高级词汇使用较少'],
    tips: ['每天跟读10分钟英语音频', '尝试用新学的词汇造句', '多听英文歌曲培养语感'],
  },
}

// 报告列表
export const mockReportList = [
  { id: 1, dialogueId: 1, topicName: 'Daily Greetings', overallScore: 84.0, createTime: '2026-03-19 10:30:00' },
  { id: 2, dialogueId: 2, topicName: 'At the Restaurant', overallScore: 79.5, createTime: '2026-03-18 15:20:00' },
  { id: 3, dialogueId: 3, topicName: 'School Life', overallScore: 88.0, createTime: '2026-03-17 09:00:00' },
]

// 学习记录
export const mockRecords = [
  { id: 1, type: 'dialogue', title: 'Daily Greetings', score: 84.0, duration: 15, createTime: '2026-03-19 10:30:00' },
  { id: 2, type: 'exam', title: 'KET 模拟测试', score: 128.5, duration: 35, createTime: '2026-03-19 14:00:00' },
  { id: 3, type: 'word', title: '单词速背 - 三年级', score: null, duration: 10, createTime: '2026-03-19 08:00:00' },
  { id: 4, type: 'dialogue', title: 'At the Restaurant', score: 79.5, duration: 20, createTime: '2026-03-18 15:20:00' },
  { id: 5, type: 'dialogue', title: 'School Life', score: 88.0, duration: 18, createTime: '2026-03-17 09:00:00' },
  { id: 6, type: 'word', title: '单词速背 - 四年级', score: null, duration: 12, createTime: '2026-03-17 07:30:00' },
]

// 获取随机 AI 回复
export function getRandomAiReply() {
  return aiReplies[Math.floor(Math.random() * aiReplies.length)]
}
