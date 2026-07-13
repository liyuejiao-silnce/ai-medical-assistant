import { useState } from 'react'
import TopBar from '../components/TopBar'
import SafetyNotice from '../components/SafetyNotice'
import Card from '../components/Card'
import PrimaryButton from '../components/PrimaryButton'
import SecondaryButton from '../components/SecondaryButton'
import { useToast } from '../components/Toast'
import { RESULT_DATA } from '../data/mockData'
import { SAFETY_DISCLAIMER } from '../data/aiPrompt'
import { apiUrl } from '../api'
import './ResultPage.css'

export default function ResultPage({ onBack, onGenerateSummary, onShowDoctors, data, lastMessage, chatHistory }) {
  const { showToast } = useToast()
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false)
  const d = data || RESULT_DATA

  const handleGenerateSummary = async () => {
    if (isGeneratingSummary) return
    setIsGeneratingSummary(true)
    try {
      const res = await fetch(apiUrl('/api/medical-summary'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: lastMessage || '',
          chatHistory: chatHistory || [],
          medicalResult: d,
        }),
      })
      const result = await res.json()
      onGenerateSummary(result)
    } catch {
      showToast('网络异常，请检查后端服务是否已启动')
    } finally {
      setIsGeneratingSummary(false)
    }
  }

  return (
    <div className="result-container">
      <TopBar title="AI 健康助手" onBack={onBack} />
      <SafetyNotice text={`⚕️ ${SAFETY_DISCLAIMER}`} />

      <main className="result-content">
        <Card>
          <div className="card-label"><span className="card-label-icon">📋</span>症状总结</div>
          <p className="card-text">{d.symptomSummary}</p>
        </Card>

        <Card className="result-card--dept">
          <div className="card-label"><span className="card-label-icon">🏥</span>建议优先咨询</div>
          <div className="dept-primary">{d.primaryDepartment}</div>
          {d.optionalDepartments && d.optionalDepartments.length > 0 && (
            <>
              <div className="dept-secondary-label">也可考虑</div>
              <div className="dept-secondary-list">
                {d.optionalDepartments.map((name) => (
                  <span key={name} className="dept-tag">{name}</span>
                ))}
              </div>
            </>
          )}
        </Card>

        <Card>
          <div className="card-label"><span className="card-label-icon">💡</span>推荐原因</div>
          <p className="card-text">{d.reason}</p>
        </Card>

        <Card className="result-card--risk">
          <div className="card-label"><span className="card-label-icon">⚠️</span>风险提醒</div>
          <p className="card-text">{d.riskWarning}</p>
        </Card>

        <Card>
          <div className="card-label"><span className="card-label-icon">📝</span>就诊前准备</div>
          <ul className="prep-list">
            {d.preparation.map((item) => (
              <li key={item} className="prep-item"><span className="prep-check">✓</span>{item}</li>
            ))}
          </ul>
        </Card>
      </main>

      <div className="result-actions">
        <PrimaryButton onClick={() => onShowDoctors(d.primaryDepartment)}>
          🔍 找{d.primaryDepartment}医生
        </PrimaryButton>
        <div className="action-btn-row">
          <SecondaryButton onClick={() => showToast('即将进入在线问诊')}>
            💬 在线问诊
          </SecondaryButton>
          <SecondaryButton
            variant="outline"
            onClick={handleGenerateSummary}
          >
            {isGeneratingSummary ? '⏳ 生成中...' : '📄 生成问诊摘要'}
          </SecondaryButton>
        </div>
      </div>
    </div>
  )
}
