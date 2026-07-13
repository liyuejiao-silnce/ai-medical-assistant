import { callZhipuVision, callZhipu, extractJSON } from './_lib/zhipu.js'
import { OCR_SYSTEM_PROMPT, REPORT_SYSTEM_PROMPT, DEFAULT_REPORT } from './_lib/prompts.js'

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  if (req.method === 'OPTIONS') return res.status(200).end()
  if (req.method === 'GET') return res.json({ status: 'ok', endpoint: '/api/ocr-report' })

  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const { imageBase64 } = req.body || {}
  if (!imageBase64) return res.status(400).json({ error: 'imageBase64 不能为空' })
  if (imageBase64.length > 50 * 1024 * 1024) return res.status(400).json({ error: '图片过大' })

  try {
    const ocrText = await callZhipuVision(OCR_SYSTEM_PROMPT, '请识别这张医疗检查报告图片中的文字内容。', imageBase64)
    if (!ocrText || ocrText.trim().length < 5) return res.status(422).json({ error: '报告识别失败，请上传更清晰的图片' })

    const raw = await callZhipu([
      { role: 'system', content: REPORT_SYSTEM_PROMPT },
      { role: 'user', content: '请解读以下检查报告：\n' + ocrText },
    ])
    const parsed = extractJSON(raw)

    res.json({
      ocrText,
      reportType: parsed?.reportType || DEFAULT_REPORT.reportType,
      abnormalItems: Array.isArray(parsed?.abnormalItems) ? parsed.abnormalItems : DEFAULT_REPORT.abnormalItems,
      summary: parsed?.summary || DEFAULT_REPORT.summary,
      recommendedDepartments: Array.isArray(parsed?.recommendedDepartments) && parsed.recommendedDepartments.length > 0 ? parsed.recommendedDepartments : DEFAULT_REPORT.recommendedDepartments,
      questionsForDoctor: Array.isArray(parsed?.questionsForDoctor) && parsed.questionsForDoctor.length > 0 ? parsed.questionsForDoctor : DEFAULT_REPORT.questionsForDoctor,
      riskWarning: parsed?.riskWarning || DEFAULT_REPORT.riskWarning,
    })
  } catch (err) {
    console.error('/api/ocr-report error:', err.message)
    res.status(502).json({ error: '报告识别失败，请上传更清晰的图片', _error: err.message })
  }
}
