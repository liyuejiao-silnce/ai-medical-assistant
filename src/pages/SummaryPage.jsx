import TopBar from '../components/TopBar'
import SafetyNotice from '../components/SafetyNotice'
import Card from '../components/Card'
import PrimaryButton from '../components/PrimaryButton'
import SecondaryButton from '../components/SecondaryButton'
import { useToast } from '../components/Toast'
import { SUMMARY_DATA } from '../data/mockData'
import { SAFETY_DISCLAIMER } from '../data/aiPrompt'
import './SummaryPage.css'

function buildCopyText(d) {
  return `【AI 问诊摘要报告】

基础信息
年龄：${d.basicInfo.age}
性别：${d.basicInfo.gender}
既往病史：${d.basicInfo.medicalHistory}
过敏史：${d.basicInfo.allergyHistory}

主诉
${d.chiefComplaint}

症状详情
症状时间：${d.symptomDetails.duration}
主要症状：${d.symptomDetails.mainSymptoms}
是否发热：${d.symptomDetails.fever}
是否用药：${d.symptomDetails.medication}
伴随症状：${d.symptomDetails.associatedSymptoms}

建议咨询科室
${d.recommendedDepartments.join(' / ')}

建议向医生确认的问题
${d.questionsForDoctor.map((q, i) => `${i + 1}. ${q}`).join('\n')}

风险提醒
${d.riskWarning}

---
⚠️ ${SAFETY_DISCLAIMER}`
}

export default function SummaryPage({ onBack, data }) {
  const { showToast } = useToast()
  const s = data || SUMMARY_DATA

  // 将新的数据格式映射到渲染格式
  const basicInfo = [
    { label: '年龄', value: s.basicInfo.age, empty: s.basicInfo.age === '暂未提供' },
    { label: '性别', value: s.basicInfo.gender, empty: s.basicInfo.gender === '暂未提供' },
    { label: '既往病史', value: s.basicInfo.medicalHistory, empty: s.basicInfo.medicalHistory === '暂未提供' },
    { label: '过敏史', value: s.basicInfo.allergyHistory, empty: s.basicInfo.allergyHistory === '暂未提供' },
  ]

  const symptomDetails = [
    { label: '症状时间', value: s.symptomDetails.duration, empty: s.symptomDetails.duration === '暂未提供' },
    { label: '主要症状', value: s.symptomDetails.mainSymptoms, empty: s.symptomDetails.mainSymptoms === '暂未提供' },
    { label: '是否发热', value: s.symptomDetails.fever, empty: s.symptomDetails.fever === '暂未提供' },
    { label: '是否用药', value: s.symptomDetails.medication, empty: s.symptomDetails.medication === '暂未提供' },
    { label: '伴随症状', value: s.symptomDetails.associatedSymptoms, empty: s.symptomDetails.associatedSymptoms === '暂未提供' },
  ]

  const deptTags = s.recommendedDepartments.map((name, i) => ({
    name,
    primary: i === 0,
  }))

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildCopyText(s))
      showToast('摘要已复制')
    } catch {
      showToast('复制失败，请手动复制')
    }
  }

  return (
    <div className="summary-container">
      <TopBar title="问诊摘要" onBack={onBack} />
      <SafetyNotice text="📋 内容仅供医生沟通参考，不能替代诊断" />

      <main className="summary-content">
        <div className="report-title-row">
          <span className="report-icon">📋</span>
          <div>
            <h2 className="report-title">AI 问诊摘要报告</h2>
            <p className="report-date">
              生成时间：{new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
        </div>

        <Card>
          <h3 className="summary-card-title">基础信息</h3>
          <div className="info-table">
            {basicInfo.map((row) => (
              <div key={row.label} className="info-row">
                <span className="info-label">{row.label}</span>
                <span className={`info-value ${row.empty ? 'info-value--empty' : ''}`}>{row.value}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="summary-card-title">主诉</h3>
          <p className="chief-complaint">{s.chiefComplaint}</p>
        </Card>

        <Card>
          <h3 className="summary-card-title">症状详情</h3>
          <div className="info-table">
            {symptomDetails.map((row) => (
              <div key={row.label} className="info-row">
                <span className="info-label">{row.label}</span>
                <span className={`info-value ${row.empty ? 'info-value--empty' : ''}`}>{row.value}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="summary-card-title">建议咨询科室</h3>
          <div className="dept-tags">
            {deptTags.map((d) => (
              <span key={d.name} className={`dept-tag ${d.primary ? 'dept-tag--primary' : ''}`}>{d.name}</span>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="summary-card-title">建议向医生确认的问题</h3>
          <ol className="question-list">
            {s.questionsForDoctor.map((q, i) => (
              <li key={i} className="question-item">{q}</li>
            ))}
          </ol>
        </Card>

        <Card className="summary-card--risk">
          <h3 className="summary-card-title summary-card-title--risk">⚠️ 风险提醒</h3>
          <p className="risk-text">{s.riskWarning}</p>
        </Card>

        <p className="summary-bottom-disclaimer">⚕️ {SAFETY_DISCLAIMER}</p>
      </main>

      <div className="summary-actions">
        <PrimaryButton onClick={() => showToast('即将进入在线问诊并附带摘要')}>
          📤 发送给医生
        </PrimaryButton>
        <div className="summary-btn-row">
          <SecondaryButton onClick={handleCopy}>📋 复制摘要</SecondaryButton>
          <SecondaryButton variant="outline" onClick={() => showToast('已保存到健康档案')}>
            💾 保存到健康档案
          </SecondaryButton>
        </div>
      </div>
    </div>
  )
}
