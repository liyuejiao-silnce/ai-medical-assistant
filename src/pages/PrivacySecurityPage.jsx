import { useState } from 'react'
import TopBar from '../components/TopBar'
import Card from '../components/Card'
import { loadPrivacySettings, savePrivacySettings } from '../data/mockData'
import { SAFETY_DISCLAIMER } from '../data/aiPrompt'
import './PrivacySecurityPage.css'

const SWITCHES = [
  { key: 'healthRecord', label: '📋 健康档案授权', desc: '允许App读取和存储你的健康档案信息' },
  { key: 'aiAccess', label: '🤖 AI助手读取健康档案', desc: '允许AI助手在问诊时参考你的健康信息' },
  { key: 'reportSave', label: '📄 报告解读保存记录', desc: '允许保存报告解读结果到本地记录' },
  { key: 'consultSave', label: '💬 问诊记录保存', desc: '允许保存在线问诊记录到本地' },
]

export default function PrivacySecurityPage({ onBack }) {
  const [s, setS] = useState(() => loadPrivacySettings())

  const toggle = (key) => {
    const next = { ...s, [key]: !s[key] }
    setS(next)
    savePrivacySettings(next)
  }

  return (
    <div className="ps-container">
      <TopBar title="隐私与安全" onBack={onBack} />
      <main className="ps-content">
        <Card className="ps-intro-card">
          <h3 className="ps-section-title">📜 隐私说明</h3>
          <p className="ps-intro">你的个人健康数据仅用于提供健康辅助服务。我们不会将你的数据用于其他用途，也不会向第三方提供你的个人信息。</p>
        </Card>

        <Card>
          <h3 className="ps-section-title">⚙️ 数据授权管理</h3>
          {SWITCHES.map(item => (
            <div key={item.key} className="ps-row">
              <div className="ps-row-info">
                <span className="ps-row-label">{item.label}</span>
                <span className="ps-row-desc">{item.desc}</span>
              </div>
              <button className={`ps-toggle ${s[item.key]?'ps-toggle--on':''}`} onClick={()=>toggle(item.key)}>
                <span className="ps-toggle-dot" />
              </button>
            </div>
          ))}
        </Card>

        <Card className="ps-safety-card">
          <h3 className="ps-section-title">⚠️ 安全提示</h3>
          <ul className="ps-safety-list">
            <li>{SAFETY_DISCLAIMER}</li>
            <li>个人健康数据仅用于提供健康辅助服务</li>
          </ul>
        </Card>
      </main>
    </div>
  )
}
