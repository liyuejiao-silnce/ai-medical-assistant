import TopBar from '../components/TopBar'
import Card from '../components/Card'
import PrimaryButton from '../components/PrimaryButton'
import SecondaryButton from '../components/SecondaryButton'
import { useToast } from '../components/Toast'
import { loadSummaries } from '../data/mockData'
import { SAFETY_DISCLAIMER } from '../data/aiPrompt'
import './AiSummaryDetailPage.css'

export default function AiSummaryDetailPage({ onBack, onShowDoctors, onBooking, summaryId }) {
  const { showToast } = useToast()
  const summaries = loadSummaries()
  const s = summaries.find((x) => x.id === summaryId) || summaries[0] || {}

  const handleCopy = async () => {
    const text = `【AI 问诊摘要】
主诉：${s.chiefComplaint || ''}
症状详情：${s.symptomDetails?.duration || ''}，${s.symptomDetails?.mainSymptoms || ''}
建议科室：${(s.departments || []).join(' / ')}
风险提醒：${s.riskWarning || ''}
---
${SAFETY_DISCLAIMER}`
    try { await navigator.clipboard.writeText(text); showToast('摘要已复制') } catch { showToast('复制失败，请手动复制') }
  }

  const symptomDetails = [
    { label: '症状时间', value: s.symptomDetails?.duration || '暂未提供' },
    { label: '主要症状', value: s.symptomDetails?.mainSymptoms || '暂未提供' },
    { label: '是否发热', value: s.symptomDetails?.fever || '暂未提供' },
    { label: '是否用药', value: s.symptomDetails?.medication || '暂未提供' },
    { label: '伴随症状', value: s.symptomDetails?.associatedSymptoms || '暂未提供' },
  ]

  return (
    <div className="asd-container">
      <TopBar title="问诊摘要详情" onBack={onBack} />

      <main className="asd-content">
        <Card>
          <h3 className="asd-section-title">📋 主诉</h3>
          <p className="asd-chief">{s.chiefComplaint}</p>
        </Card>

        <Card>
          <h3 className="asd-section-title">📝 症状详情</h3>
          <div className="asd-table">
            {symptomDetails.map((r) => (
              <div key={r.label} className="asd-row">
                <span className="asd-label">{r.label}</span>
                <span className={`asd-value ${r.value === '暂未提供' ? 'asd-value--empty' : ''}`}>{r.value}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="asd-section-title">🏥 建议咨询科室</h3>
          <div className="asd-tags">
            {(s.departments || []).map((d, i) => (
              <span key={d} className={`asd-tag ${i === 0 ? 'asd-tag--primary' : ''}`}>{d}</span>
            ))}
          </div>
        </Card>

        {(s.questionsForDoctor || []).length > 0 && (
          <Card>
            <h3 className="asd-section-title">❓ 建议向医生确认的问题</h3>
            <ol className="asd-qlist">
              {(s.questionsForDoctor || []).map((q, i) => (
                <li key={i} className="asd-qitem">{q}</li>
              ))}
            </ol>
          </Card>
        )}

        <Card className="asd-risk-card">
          <h3 className="asd-section-title asd-section-title--risk">⚠️ 风险提醒</h3>
          <p className="asd-risk-text">{s.riskWarning}</p>
        </Card>

        <p className="asd-disclaimer">⚕️ {SAFETY_DISCLAIMER}</p>
      </main>

      <div className="asd-bottom">
        <SecondaryButton onClick={handleCopy}>📋 复制摘要</SecondaryButton>
        <SecondaryButton onClick={() => onShowDoctors && onShowDoctors(s.department || '全科')}>
          👨‍⚕️ 去找医生
        </SecondaryButton>
        <PrimaryButton onClick={() => {
          const doc = { name: s.department + '医生', department: s.department, price: 39 }
          onBooking && onBooking(doc, 'online')
        }}>
          💬 在线问诊
        </PrimaryButton>
      </div>
    </div>
  )
}
