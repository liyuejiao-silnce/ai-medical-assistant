import { callZhipu, extractJSON } from './_lib/zhipu.js'
import { REPORT_SUMMARY_PROMPT, DEFAULT_REPORT_SUMMARY } from './_lib/prompts.js'

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  if (req.method === 'OPTIONS') return res.status(200).end()
  if (req.method === 'GET') return res.json({ status: 'ok', endpoint: '/api/report-summary' })

  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const { ocrText, analysisResult } = req.body || {}
  if (!ocrText || !ocrText.trim()) return res.status(400).json({ error: 'ocrText 不能为空' })

  const parts = [`OCR 识别文字：\n${ocrText}`]
  if (analysisResult) parts.push(`报告解读结果：\n${JSON.stringify(analysisResult)}`)

  try {
    const raw = await callZhipu([
      { role: 'system', content: REPORT_SUMMARY_PROMPT },
      { role: 'user', content: parts.join('\n\n') },
    ])
    const parsed = extractJSON(raw)
    if (!parsed) return res.json(DEFAULT_REPORT_SUMMARY)

    res.json({
      chiefComplaint: parsed.chiefComplaint || DEFAULT_REPORT_SUMMARY.chiefComplaint,
      reportSummary: parsed.reportSummary || DEFAULT_REPORT_SUMMARY.reportSummary,
      abnormalItems: Array.isArray(parsed.abnormalItems) ? parsed.abnormalItems : DEFAULT_REPORT_SUMMARY.abnormalItems,
      recommendedDepartments: Array.isArray(parsed.recommendedDepartments) && parsed.recommendedDepartments.length > 0 ? parsed.recommendedDepartments : DEFAULT_REPORT_SUMMARY.recommendedDepartments,
      questionsForDoctor: Array.isArray(parsed.questionsForDoctor) && parsed.questionsForDoctor.length > 0 ? parsed.questionsForDoctor : DEFAULT_REPORT_SUMMARY.questionsForDoctor,
      riskWarning: parsed.riskWarning || DEFAULT_REPORT_SUMMARY.riskWarning,
    })
  } catch (err) {
    console.error('/api/report-summary error:', err.message)
    res.json({ ...DEFAULT_REPORT_SUMMARY, _error: err.message })
  }
}
