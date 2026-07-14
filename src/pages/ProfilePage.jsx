import BottomNav from '../components/BottomNav'
import { loadUserProfile, loadAppointments, loadRecords, loadReports, loadSummaries } from '../data/mockData'
import { SAFETY_DISCLAIMER } from '../data/aiPrompt'
import './ProfilePage.css'

const MENU_ITEMS = [
  { icon: '👤', label: '个人资料', target: 'profile-detail' },
  { icon: '📋', label: '健康档案', target: 'health-profile' },
  { icon: '📅', label: '我的预约', target: 'my-appointments' },
  { icon: '💬', label: '问诊记录', target: 'records' },
  { icon: '📄', label: '报告解读记录', target: 'report' },
  { icon: '🔔', label: '消息中心', target: 'messages' },
  { icon: '📖', label: '项目说明', target: 'project-intro' },
]

const MENU_ITEMS2 = [
  { icon: '🔒', label: '隐私与安全', target: 'privacy' },
  { icon: '⚙️', label: '设置', target: 'settings' },
  { icon: 'ℹ️', label: '关于我们', target: 'about' },
]

export default function ProfilePage({ onBack, onNavigate }) {
  const user = loadUserProfile()
  const apts = loadAppointments().length
  const recs = loadRecords().length
  const rpts = loadReports().length
  const sums = loadSummaries().length
  const total = apts + recs + rpts + sums
  const completeness = Math.min(100, total > 0 ? 80 : 60)

  return (
    <div className="pp-container">
      <main className="pp-content">
        {/* 用户信息卡片 */}
        <div className="pp-user-card">
          <div className="pp-user-body">
            <div className="pp-avatar">👩</div>
            <div className="pp-user-info">
              <h2 className="pp-name">{user.name}</h2>
              <p className="pp-meta">{user.age}岁 · {user.gender} · {user.phone}</p>
              <div className="pp-completeness">
                <div className="pp-bar"><div className="pp-bar-fill" style={{width:completeness+'%'}} /></div>
                <span className="pp-bar-text">档案完整度 {completeness}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* 快捷数据 */}
        <div className="pp-stats">
          {[{n:apts,l:'我的预约'},{n:recs,l:'问诊记录'},{n:rpts,l:'报告记录'},{n:sums,l:'AI摘要'}].map(s=>(
            <div key={s.l} className="pp-stat-item">
              <span className="pp-stat-num">{s.n}</span>
              <span className="pp-stat-label">{s.l}</span>
            </div>
          ))}
        </div>

        {/* 功能列表1 */}
        <div className="pp-menu-card">
          {MENU_ITEMS.map(m => (
            <div key={m.target} className="pp-menu-item" onClick={()=>onNavigate&&onNavigate(m.target)}>
              <span className="pp-menu-icon">{m.icon}</span>
              <span className="pp-menu-label">{m.label}</span>
              <span className="pp-menu-arrow">→</span>
            </div>
          ))}
        </div>

        {/* 功能列表2 */}
        <div className="pp-menu-card">
          {MENU_ITEMS2.map(m => (
            <div key={m.target} className="pp-menu-item" onClick={()=>onNavigate&&onNavigate(m.target)}>
              <span className="pp-menu-icon">{m.icon}</span>
              <span className="pp-menu-label">{m.label}</span>
              <span className="pp-menu-arrow">→</span>
            </div>
          ))}
        </div>

        <p className="pp-disclaimer">⚕️ {SAFETY_DISCLAIMER}</p>
      </main>
      <BottomNav active="profile" onNavigate={onNavigate} />
    </div>
  )
}
