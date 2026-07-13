import { callZhipu, extractJSON } from './_lib/zhipu.js'
import { SUMMARY_SYSTEM_PROMPT, DEFAULT_SUMMARY } from './_lib/prompts.js'

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  if (req.method === 'OPTIONS') return res.status(200).end()
  if (req.method === 'GET') return res.json({ status: 'ok', endpoint: '/api/medical-summary' })

  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const { message, chatHistory, medicalResult } = req.body || {}
  if (!message || !message.trim()) return res.status(400).json({ error: 'message 不能为空' })

  const parts = [`用户症状描述：${message}`]
  if (chatHistory?.length) {
    parts.push('对话记录：\n' + chatHistory.filter(m => m.text).map(m => `${m.role === 'user' ? '用户' : 'AI助手'}：${m.text}`).join('\n'))
  }
  if (medicalResult) parts.push(`就医建议：科室=${medicalResult.primaryDepartment}，原因=${medicalResult.reason}`)

  try {
    const raw = await callZhipu([
      { role: 'system', content: SUMMARY_SYSTEM_PROMPT },
      { role: 'user', content: parts.join('\n\n') },
    ])
    const parsed = extractJSON(raw)
    if (!parsed) return res.json(DEFAULT_SUMMARY)

    res.json({
      basicInfo: { age: parsed.basicInfo?.age || DEFAULT_SUMMARY.basicInfo.age, gender: parsed.basicInfo?.gender || DEFAULT_SUMMARY.basicInfo.gender, medicalHistory: parsed.basicInfo?.medicalHistory || DEFAULT_SUMMARY.basicInfo.medicalHistory, allergyHistory: parsed.basicInfo?.allergyHistory || DEFAULT_SUMMARY.basicInfo.allergyHistory },
      chiefComplaint: parsed.chiefComplaint || DEFAULT_SUMMARY.chiefComplaint,
      symptomDetails: { duration: parsed.symptomDetails?.duration || DEFAULT_SUMMARY.symptomDetails.duration, mainSymptoms: parsed.symptomDetails?.mainSymptoms || DEFAULT_SUMMARY.symptomDetails.mainSymptoms, fever: parsed.symptomDetails?.fever || DEFAULT_SUMMARY.symptomDetails.fever, medication: parsed.symptomDetails?.medication || DEFAULT_SUMMARY.symptomDetails.medication, associatedSymptoms: parsed.symptomDetails?.associatedSymptoms || DEFAULT_SUMMARY.symptomDetails.associatedSymptoms },
      recommendedDepartments: Array.isArray(parsed.recommendedDepartments) && parsed.recommendedDepartments.length > 0 ? parsed.recommendedDepartments : DEFAULT_SUMMARY.recommendedDepartments,
      questionsForDoctor: Array.isArray(parsed.questionsForDoctor) && parsed.questionsForDoctor.length > 0 ? parsed.questionsForDoctor : DEFAULT_SUMMARY.questionsForDoctor,
      riskWarning: parsed.riskWarning || DEFAULT_SUMMARY.riskWarning,
    })
  } catch (err) {
    console.error('/api/medical-summary error:', err.message)
    res.json({ ...DEFAULT_SUMMARY, _error: err.message })
  }
}
