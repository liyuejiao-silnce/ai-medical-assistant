import { useState, useMemo } from 'react'
import TopBar from '../components/TopBar'
import BottomNav from '../components/BottomNav'
import EmptyState from '../components/EmptyState'
import { loadMessages, markMessageRead, markAllRead, clearReadMessages } from '../data/mockData'
import './MessageCenterPage.css'

const TABS = ['全部', '问诊消息', '预约提醒', '报告通知', '系统通知']
const TYPE_MAP = { '问诊消息': 'consultation', '预约提醒': 'appointment', '报告通知': 'report', '系统通知': 'system' }
const TYPE_ICON = { consultation: '💬', appointment: '📅', report: '📄', system: '🔔' }

export default function MessageCenterPage({ onBack, onNavigate, onViewMessage, onSettings }) {
  const [messages, setMessages] = useState(() => loadMessages())
  const [activeTab, setActiveTab] = useState('全部')
  const unreadCount = messages.filter(m => !m.isRead).length

  const filtered = useMemo(() => {
    if (activeTab === '全部') return messages
    return messages.filter(m => m.type === TYPE_MAP[activeTab])
  }, [messages, activeTab])

  const refresh = (list) => { setMessages([...list]) }

  return (
    <div className="msg-container">
      <TopBar title="消息" onBack={onBack} />
      <main className="msg-content">
        {/* 顶部操作栏 */}
        <div className="msg-toolbar">
          <span className="msg-unread">{unreadCount > 0 ? `${unreadCount} 条未读` : '全部已读'}</span>
          <div className="msg-toolbar-actions">
            {unreadCount > 0 && <button className="msg-action-btn" onClick={() => refresh(markAllRead())}>全部已读</button>}
            <button className="msg-action-btn" onClick={() => refresh(clearReadMessages())}>清空已读</button>
            <button className="msg-action-btn" onClick={onSettings}>⚙️ 设置</button>
          </div>
        </div>

        {/* 分类标签 */}
        <div className="msg-tabs">
          {TABS.map(t => (
            <button key={t} className={`msg-tab ${t===activeTab?'msg-tab--active':''}`} onClick={()=>setActiveTab(t)}>
              {t} {t !== '全部' && <span className="msg-tab-count">{messages.filter(m=>m.type===TYPE_MAP[t]&&!m.isRead).length||''}</span>}
            </button>
          ))}
        </div>

        {/* 消息列表 */}
        {filtered.length === 0 ? (
          <EmptyState icon="🔔" text="暂无消息，有新的问诊或预约提醒会显示在这里" />
        ) : (
          <div className="msg-list">
            {filtered.map(m => (
              <div key={m.id} className={`msg-item ${!m.isRead?'msg-item--unread':''}`}
                onClick={() => { refresh(markMessageRead(m.id)); onViewMessage && onViewMessage(m) }}>
                <span className="msg-icon">{TYPE_ICON[m.type] || '📌'}</span>
                <div className="msg-body">
                  <div className="msg-header">
                    <span className="msg-title">{m.title}</span>
                    {!m.isRead && <span className="msg-dot" />}
                  </div>
                  <p className="msg-preview">{m.content.slice(0, 50)}{m.content.length>50?'...':''}</p>
                  <span className="msg-time">{m.time}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      <BottomNav active="messages" onNavigate={onNavigate} />
    </div>
  )
}
