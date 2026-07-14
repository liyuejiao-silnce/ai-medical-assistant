import TopBar from '../components/TopBar'
import Card from '../components/Card'
import PrimaryButton from '../components/PrimaryButton'
import { SAFETY_DISCLAIMER } from '../data/aiPrompt'
import './MessageDetailPage.css'

const TYPE_LABEL = { consultation: '💬 问诊消息', appointment: '📅 预约提醒', report: '📄 报告通知', system: '🔔 系统通知' }

export default function MessageDetailPage({ onBack, message, onNavigate }) {
  const m = message || {}
  const actions = {
    consultation: () => onNavigate && onNavigate('records'),
    appointment: () => onNavigate && onNavigate('my-appointments'),
    report: () => onNavigate && onNavigate('report'),
    system: () => onBack && onBack(),
  }

  return (
    <div className="md-container">
      <TopBar title="消息详情" onBack={onBack} />
      <main className="md-content">
        <Card>
          <div className="md-type-badge">{TYPE_LABEL[m.type] || '📌 消息'}</div>
          <h2 className="md-title">{m.title}</h2>
          <span className="md-time">{m.time}</span>
        </Card>

        <Card>
          <p className="md-body">{m.content}</p>
        </Card>

        {m.status && (
          <Card>
            <p className="md-status">状态：{m.status}</p>
          </Card>
        )}
      </main>

      <div className="md-bottom">
        <PrimaryButton onClick={() => (actions[m.type] || actions.system)()}>
          {m.actionText || '返回'}
        </PrimaryButton>
      </div>
    </div>
  )
}
