// ===== 智谱 API 调用封装（Vercel Serverless 通用） =====

const ZHIPU_API_URL = 'https://open.bigmodel.cn/api/paas/v4/chat/completions'

/**
 * 调用智谱 GLM API（带重试）
 */
export async function callZhipu(messages, model = 'glm-4-flash', retries = 2) {
  const apiKey = process.env.ZHIPU_API_KEY
  if (!apiKey) throw new Error('MISSING_KEY')

  let lastError = null
  for (let i = 0; i <= retries; i++) {
    try {
      const res = await fetch(ZHIPU_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({ model, messages, temperature: 0.3 }),
      })

      if (res.ok) {
        const data = await res.json()
        const content = data?.choices?.[0]?.message?.content
        if (content) return content
        console.error('❌ 智谱 API 返回格式异常:', JSON.stringify(data).slice(0, 300))
        throw new Error('BAD_FORMAT')
      }

      if ((res.status === 429 || res.status === 503) && i < retries) {
        const wait = (i + 1) * 2000
        console.warn(`⚠️ 智谱 API ${res.status}，${wait / 1000}s 后重试 (${i + 1}/${retries})`)
        await new Promise((r) => setTimeout(r, wait))
        continue
      }

      const errText = await res.text()
      console.error(`❌ 智谱 API 返回错误 ${res.status}:`, errText.slice(0, 300))
      throw new Error(`HTTP_${res.status}`)
    } catch (err) {
      lastError = err
      if (err.message === 'MISSING_KEY' || err.message === 'BAD_FORMAT') throw err
      if (i < retries) {
        const wait = (i + 1) * 1500
        console.warn(`⚠️ 网络错误，${wait / 1000}s 后重试 (${i + 1}/${retries})`)
        await new Promise((r) => setTimeout(r, wait))
      }
    }
  }
  throw lastError || new Error('MAX_RETRIES')
}

/**
 * 调用智谱 Vision 模型（图片 OCR）
 */
export async function callZhipuVision(systemPrompt, userText, imageBase64, retries = 2) {
  const apiKey = process.env.ZHIPU_API_KEY
  if (!apiKey) throw new Error('MISSING_KEY')

  const imageUrl = imageBase64.startsWith('data:')
    ? imageBase64
    : 'data:image/png;base64,' + imageBase64

  const messages = [
    { role: 'system', content: systemPrompt },
    {
      role: 'user',
      content: [
        { type: 'image_url', image_url: { url: imageUrl } },
        { type: 'text', text: userText },
      ],
    },
  ]

  let lastError = null
  for (let i = 0; i <= retries; i++) {
    try {
      const res = await fetch(ZHIPU_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({ model: 'glm-4v', messages, temperature: 0.1, max_tokens: 2048 }),
      })

      if (res.ok) {
        const data = await res.json()
        const content = data?.choices?.[0]?.message?.content
        if (content) return content
        throw new Error('BAD_FORMAT')
      }

      if ((res.status === 429 || res.status === 503) && i < retries) {
        const wait = (i + 1) * 2500
        console.warn(`⚠️ 智谱 Vision API ${res.status}，${wait / 1000}s 后重试`)
        await new Promise((r) => setTimeout(r, wait))
        continue
      }

      const errText = await res.text()
      console.error(`❌ 智谱 Vision API 错误 ${res.status}:`, errText.slice(0, 300))
      throw new Error(`HTTP_${res.status}`)
    } catch (err) {
      lastError = err
      if (err.message === 'MISSING_KEY' || err.message === 'BAD_FORMAT') throw err
      if (i < retries) {
        await new Promise((r) => setTimeout(r, 2000))
      }
    }
  }
  throw lastError || new Error('MAX_RETRIES')
}

/** 从 AI 返回中提取 JSON */
export function extractJSON(text) {
  const cleaned = text.replace(/```json\s*/gi, '').replace(/```\s*/g, '').trim()
  const match = cleaned.match(/\{[\s\S]*\}/)
  if (!match) return null
  try { return JSON.parse(match[0]) } catch { return null }
}
