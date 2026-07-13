import { callZhipu } from './_lib/zhipu.js'
import { CHAT_SYSTEM_PROMPT } from './_lib/prompts.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const { message } = req.body || {}
  if (!message || !message.trim()) return res.status(400).json({ error: 'message 不能为空' })

  try {
    const reply = await callZhipu([
      { role: 'system', content: CHAT_SYSTEM_PROMPT },
      { role: 'user', content: message },
    ])
    res.json({ reply })
  } catch (err) {
    if (err.message === 'MISSING_KEY') return res.status(500).json({ reply: '请先配置智谱 API Key' })
    console.error('❌ /api/chat 失败:', err.message)
    res.status(502).json({ reply: 'AI服务暂时不可用，请稍后再试' })
  }
}
