import { useState } from 'react'
import TopBar from '../components/TopBar'
import Card from '../components/Card'
import { loadNotifySettings, saveNotifySettings } from '../data/mockData'
import './NotificationSettingsPage.css'

const REMIND_OPTIONS = ['15分钟', '30分钟', '1小时']

export default function NotificationSettingsPage({ onBack }) {
  const [settings, setSettings] = useState(() => loadNotifySettings())

  const toggle = (key) => {
    const next = { ...settings, [key]: !settings[key] }
    setSettings(next)
    saveNotifySettings(next)
  }

  const setRemind = (val) => {
    const next = { ...settings, remindBefore: val }
    setSettings(next)
    saveNotifySettings(next)
  }

  return (
    <div className="ns-container">
      <TopBar title="通知设置" onBack={onBack} />
      <main className="ns-content">
        <Card>
          <h3 className="ns-section-title">📢 通知类型</h3>
          {[
            { key: 'consultation', label: '💬 问诊消息通知' },
            { key: 'appointment', label: '📅 预约提醒通知' },
            { key: 'report', label: '📄 报告解读通知' },
            { key: 'system', label: '🔔 系统通知' },
          ].map(item => (
            <div key={item.key} className="ns-row">
              <span className="ns-label">{item.label}</span>
              <button className={`ns-toggle ${settings[item.key]?'ns-toggle--on':''}`}
                onClick={() => toggle(item.key)}>
                <span className="ns-toggle-dot" />
              </button>
            </div>
          ))}
        </Card>

        <Card>
          <h3 className="ns-section-title">⏰ 提前提醒时间</h3>
          <div className="ns-remind-options">
            {REMIND_OPTIONS.map(opt => (
              <button key={opt} className={`ns-remind-btn ${settings.remindBefore===opt?'ns-remind-btn--active':''}`}
                onClick={() => setRemind(opt)}>{opt}</button>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="ns-section-title">🌙 免打扰时段</h3>
          <p className="ns-quiet">{settings.quietHours}</p>
        </Card>
      </main>
    </div>
  )
}
