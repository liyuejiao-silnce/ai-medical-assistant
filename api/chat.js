import { callZhipu } from './_lib/zhipu.js'
import { CHAT_SYSTEM_PROMPT } from './_lib/prompts.js'

export default async function handler(req, res) {
  // CORS
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  if (req.method === 'OPTIONS') return res.status(200).end()

  // GET 健康检查
  if (req.method === 'GET') {
    return res.status(200).json({ ok: true, message: 'API is running', hasKey: !!process.env.ZHIPU_API_KEY })
  }

  // POST 处理
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' })
  }

  const body = req.body || {}

  // 兼容 message 和 messages 两种格式
  let messages
  if (body.messages) {
    messages = body.messages
  } else if (body.message) {
    messages = [
      { role: 'system', content: CHAT_SYSTEM_PROMPT },
      { role: 'user', content: body.message },
    ]
  } else {
    return res.status(400).json({ ok: false, error: 'message 不能为空' })
  }

  try {
    const reply = await callZhipu(messages)
    return res.status(200).json({ reply })
  } catch (err) {
    console.error('/api/chat error:', err.message)
    return res.status(502).json({
      ok: false,
      error: 'AI service failed',
      detail: err.message,
    })
  }
}
