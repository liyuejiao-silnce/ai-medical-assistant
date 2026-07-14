import { useState } from 'react'
import { useToast } from '../components/Toast'
import BottomNav from '../components/BottomNav'
import DigitalHumanCard from '../components/DigitalHumanCard'
import DigitalHumanIntroModal from '../components/DigitalHumanIntroModal'
import { loadMessages, loadAppointments, loadReports } from '../data/mockData'
import { getSavedCity } from '../data/locationUtils'
import { loadProfile } from '../components/HealthProfileCard'
import { SAFETY_DISCLAIMER } from '../data/aiPrompt'
import './HomePage.css'

const SERVICES = [
  { icon: '👨‍⚕️', label: '找医生', target: 'doctors' },
  { icon: '📅', label: '去挂号', target: 'doctors' },
  { icon: '💬', label: '在线问诊', target: 'chat' },
  { icon: '📄', label: '报告解读', target: 'report' },
  { icon: '📋', label: '健康档案', target: 'profile' },
  { icon: '📌', label: '我的预约', target: 'my-appointments' },
  { icon: '💊', label: '问诊记录', target: 'records' },
  { icon: '🔔', label: '消息中心', target: 'messages' },
  { icon: '🏥', label: '附近医院', target: 'nearby-hospitals' },
  { icon: '🩺', label: '小医数字助手', target: 'xiaoyi' },
]

export default function HomePage({ onNavigate }) {
  const { showToast } = useToast()
  const [showIntro, setShowIntro] = useState(() => !localStorage.getItem('hasSeenDigitalHumanIntro'))
  const handleCloseIntro = () => { localStorage.setItem('hasSeenDigitalHumanIntro','1'); setShowIntro(false) }
  const unreadCount = loadMessages().filter(m => !m.isRead).length
  const apts = loadAppointments().filter(a => a.status === '待就诊')
  const reports = loadReports()
  const profile = loadProfile()
  const hasHistory = profile.history && profile.history.length > 0

  return (
    <div className="app-container">
      {/* 顶部区域 */}
      <header className="home-header">
        <div className="home-header-top">
          <div className="home-greeting">
            <span className="home-city" onClick={() => onNavigate('location')}>📍 {getSavedCity()}  ›</span>
            <h2 className="home-hi">您好，李女士 👋</h2>
          </div>
          <div className="home-header-actions">
            <button className="home-msg-btn" onClick={() => onNavigate('messages')}>
              🔔
              {unreadCount > 0 && <span className="home-msg-badge">{unreadCount}</span>}
            </button>
          </div>
        </div>
        <div className="home-search" onClick={() => onNavigate('doctors')}>
          <span className="home-search-icon">🔍</span>
          <span className="home-search-placeholder">搜索医生 / 疾病 / 科室...</span>
        </div>
      </header>

      <main className="home-content">
        {/* 小医 AI 健康助手 */}
        <DigitalHumanCard state="idle" onTalk={() => onNavigate('chat')} onIntro={() => setShowIntro(true)} />
        {/* 小医提醒 */}
        {hasHistory && (
          <div className="home-xiaoyi-reminder" onClick={() => onNavigate('xiaoyi')}>
            <span>💡</span>
            <span>根据你的历史记录，你之前咨询过 <strong>{profile.history[0].slice(0, 15)}</strong> 等问题。点击和小医聊聊 →</span>
          </div>
        )}

        <div className="home-ai-shortcuts-out">
          {[
            { icon: '🩺', label: '症状咨询', target: 'chat', topic: '症状咨询' },
            { icon: '🏥', label: '帮我选科室', target: 'chat', topic: '帮我选科室' },
            { icon: '📄', label: '报告解读', target: 'report' },
            { icon: '📋', label: '问诊摘要', target: 'profile' },
          ].map(s => (
            <button key={s.label} className="home-ai-shortcut" onClick={() => onNavigate(s.target, s.topic)}>
              <span className="home-ai-shortcut-icon">{s.icon}</span>
              <span className="home-ai-shortcut-label">{s.label}</span>
            </button>
          ))}
        </div>

        {/* 常用服务九宫格 */}
        <div className="home-service-grid">
          {SERVICES.map(s => (
            <div key={s.label} className="home-service-item" onClick={() => onNavigate(s.target)}>
              <span className="home-service-icon">{s.icon}</span>
              <span className="home-service-label">{s.label}</span>
            </div>
          ))}
        </div>

        {/* 今日提醒 */}
        {(apts.length > 0 || unreadCount > 0 || reports.length > 0) && (
          <div className="home-reminders">
            <h3 className="home-section-title">📌 今日提醒</h3>
            {apts.map(a => (
              <div key={a.id} className="home-reminder" onClick={() => onNavigate('my-appointments')}>
                <span className="home-reminder-icon">📅</span>
                <span className="home-reminder-text">明天 {a.appointmentTime?.split(' ')[1] || '09:00'} 有{a.department}预约</span>
              </div>
            ))}
            {unreadCount > 0 && (
              <div className="home-reminder" onClick={() => onNavigate('messages')}>
                <span className="home-reminder-icon">💬</span>
                <span className="home-reminder-text">有 {unreadCount} 条问诊消息待查看</span>
              </div>
            )}
            {reports.length > 0 && (
              <div className="home-reminder" onClick={() => onNavigate('profile')}>
                <span className="home-reminder-icon">📄</span>
                <span className="home-reminder-text">{reports[0].reportType || '检查报告'}解读已保存</span>
              </div>
            )}
          </div>
        )}

        {/* 健康管理 */}
        <div className="home-health-mgmt">
          <h3 className="home-section-title">💚 健康管理</h3>
          <div className="home-health-grid">
            {[
              { icon: '🤖', label: 'AI问诊摘要', target: 'profile' },
              { icon: '📄', label: '报告记录', target: 'report' },
              { icon: '💊', label: '用药记录', target: 'profile' },
              { icon: '🔄', label: '复诊提醒', target: 'my-appointments' },
            ].map(h => (
              <div key={h.label} className="home-health-item" onClick={() => onNavigate(h.target)}>
                <span className="home-health-icon">{h.icon}</span>
                <span className="home-health-label">{h.label}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="home-bottom-disclaimer">⚕️ {SAFETY_DISCLAIMER}</p>
      </main>

      {showIntro && <DigitalHumanIntroModal onClose={handleCloseIntro} />}
      <BottomNav active="home" onNavigate={onNavigate} />
    </div>
  )
}
