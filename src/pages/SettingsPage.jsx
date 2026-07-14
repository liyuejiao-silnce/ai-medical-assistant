import TopBar from '../components/TopBar'
import Card from '../components/Card'
import { useToast } from '../components/Toast'
import './SettingsPage.css'

const ITEMS = [
  { icon: '🔐', label: '账号与安全', action: 'toast', msg: '账号安全功能即将上线' },
  { icon: '🔔', label: '通知设置', action: 'navigate', target: 'notify-settings' },
  { icon: '🔒', label: '隐私设置', action: 'navigate', target: 'privacy' },
  { icon: '🗑️', label: '清除缓存', action: 'confirm', msg: '缓存已清除' },
  { icon: '💬', label: '意见反馈', action: 'toast', msg: '感谢你的反馈，我们会尽快处理' },
  { icon: 'ℹ️', label: '关于我们', action: 'navigate', target: 'about' },
]

const bottomItems = [{ icon: '🚪', label: '退出登录', action: 'confirm', msg: '已退出登录', danger: true }]

export default function SettingsPage({ onBack, onNavigate }) {
  const { showToast } = useToast()

  const handle = (item) => {
    if (item.action === 'navigate') { onNavigate && onNavigate(item.target) }
    else if (item.action === 'toast' || item.action === 'confirm') { showToast(item.msg) }
  }

  return (
    <div className="sp-container">
      <TopBar title="设置" onBack={onBack} />
      <main className="sp-content">
        <Card>
          {ITEMS.map(item => (
            <div key={item.label} className="sp-item" onClick={() => handle(item)}>
              <span className="sp-icon">{item.icon}</span>
              <span className="sp-label">{item.label}</span>
              <span className="sp-arrow">→</span>
            </div>
          ))}
        </Card>
        <Card>
          {bottomItems.map(item => (
            <div key={item.label} className={`sp-item ${item.danger?'sp-item--danger':''}`} onClick={() => handle(item)}>
              <span className="sp-icon">{item.icon}</span>
              <span className="sp-label">{item.label}</span>
              <span className="sp-arrow">→</span>
            </div>
          ))}
        </Card>
      </main>
    </div>
  )
}
