import { callZhipu, extractJSON } from './_lib/zhipu.js'
import { REPORT_SYSTEM_PROMPT, DEFAULT_REPORT } from './_lib/prompts.js'

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  if (req.method === 'OPTIONS') return res.status(200).end()
  if (req.method === 'GET') return res.json({ status: 'ok', endpoint: '/api/report-analysis' })

  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const { reportText } = req.body || {}
  if (!reportText || !reportText.trim()) return res.status(400).json({ error: 'reportText 不能为空' })

  try {
    const raw = await callZhipu([
      { role: 'system', content: REPORT_SYSTEM_PROMPT },
      { role: 'user', content: '请解读以下检查报告：\n' + reportText },
    ])
    const parsed = extractJSON(raw)
    if (!parsed) return res.json(DEFAULT_REPORT)

    res.json({
      reportType: parsed.reportType || DEFAULT_REPORT.reportType,
      abnormalItems: Array.isArray(parsed.abnormalItems) ? parsed.abnormalItems : DEFAULT_REPORT.abnormalItems,
      summary: parsed.summary || DEFAULT_REPORT.summary,
      recommendedDepartments: Array.isArray(parsed.recommendedDepartments) && parsed.recommendedDepartments.length > 0 ? parsed.recommendedDepartments : DEFAULT_REPORT.recommendedDepartments,
      questionsForDoctor: Array.isArray(parsed.questionsForDoctor) && parsed.questionsForDoctor.length > 0 ? parsed.questionsForDoctor : DEFAULT_REPORT.questionsForDoctor,
      riskWarning: parsed.riskWarning || DEFAULT_REPORT.riskWarning,
    })
  } catch (err) {
    console.error('/api/report-analysis error:', err.message)
    res.json({ ...DEFAULT_REPORT, _error: err.message })
  }
}
