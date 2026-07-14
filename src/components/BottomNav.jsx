import './BottomNav.css'

const TABS = [
  { key: 'home', icon: '🏠', label: '首页' },
  { key: 'doctors', icon: '👨‍⚕️', label: '找医生' },
  { key: 'chat', icon: '🩺', label: 'AI助手' },
  { key: 'messages', icon: '🔔', label: '消息' },
  { key: 'profile', icon: '👤', label: '我的' },
]

export default function BottomNav({ active, onNavigate }) {
  return (
    <nav className="bn-nav">
      {TABS.map((tab) => (
        <div
          key={tab.key}
          className={`bn-item ${active === tab.key ? 'bn-item--active' : ''} ${tab.key === 'chat' ? 'bn-item--center' : ''}`}
          onClick={() => onNavigate(tab.key)}
        >
          <span className={`bn-icon ${tab.key === 'chat' ? 'bn-icon--center' : ''}`}>{tab.icon}</span>
          <span className="bn-label">{tab.label}</span>
        </div>
      ))}
    </nav>
  )
}
