import { callZhipu, extractJSON } from './_lib/zhipu.js'
import { RESULT_SYSTEM_PROMPT, DEFAULT_RESULT } from './_lib/prompts.js'

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  if (req.method === 'OPTIONS') return res.status(200).end()
  if (req.method === 'GET') return res.json({ status: 'ok', endpoint: '/api/medical-result' })

  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const { message } = req.body || {}
  if (!message || !message.trim()) return res.status(400).json({ error: 'message 不能为空' })

  try {
    const raw = await callZhipu([
      { role: 'system', content: RESULT_SYSTEM_PROMPT },
      { role: 'user', content: message },
    ])
    const parsed = extractJSON(raw)
    if (!parsed) return res.json(DEFAULT_RESULT)

    res.json({
      symptomSummary: parsed.symptomSummary || DEFAULT_RESULT.symptomSummary,
      primaryDepartment: parsed.primaryDepartment || DEFAULT_RESULT.primaryDepartment,
      optionalDepartments: Array.isArray(parsed.optionalDepartments) && parsed.optionalDepartments.length > 0 ? parsed.optionalDepartments : DEFAULT_RESULT.optionalDepartments,
      reason: parsed.reason || DEFAULT_RESULT.reason,
      riskWarning: parsed.riskWarning || DEFAULT_RESULT.riskWarning,
      preparation: Array.isArray(parsed.preparation) && parsed.preparation.length > 0 ? parsed.preparation : DEFAULT_RESULT.preparation,
    })
  } catch (err) {
    console.error('/api/medical-result error:', err.message)
    res.json({ ...DEFAULT_RESULT, _error: err.message })
  }
}
