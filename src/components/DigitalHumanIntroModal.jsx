import DynamicDoctorAvatar from './DynamicDoctorAvatar'
import { SAFETY_DISCLAIMER } from '../data/aiPrompt'
import './DigitalHumanIntroModal.css'

export default function DigitalHumanIntroModal({ onClose }) {
  return (
    <div className="dim-overlay" onClick={onClose}>
      <div className="dim-modal" onClick={e => e.stopPropagation()}>
        <DynamicDoctorAvatar state="idle" size={80} />
        <h2 className="dim-name">你好，我是小医 👋</h2>
        <p className="dim-desc">AI 数字健康助手</p>
        <div className="dim-features">
          <span>🩺 症状咨询</span><span>🏥 科室推荐</span>
          <span>📄 报告解读</span><span>📋 问诊摘要</span>
        </div>
        <div className="dim-safety">
          ⚠️ 我是 AI 助手，{SAFETY_DISCLAIMER}
        </div>
        <button className="dim-btn" onClick={onClose}>开始咨询</button>
      </div>
    </div>
  )
}
