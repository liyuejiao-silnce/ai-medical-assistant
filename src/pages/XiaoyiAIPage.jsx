import { useState, useRef, useEffect } from 'react'
import TopBar from '../components/TopBar'
import XiaoyiAvatar from '../components/XiaoyiAvatar'
import XiaoyiVoiceButton from '../components/XiaoyiVoiceButton'
import { useVoicePlayer } from '../components/XiaoyiVoicePlayer'
import HealthProfileCard from '../components/HealthProfileCard'
import { addConsultation, loadProfile } from '../components/HealthProfileCard'
import { useToast } from '../components/Toast'
import { apiFetch } from '../api'
import { SAFETY_DISCLAIMER } from '../data/aiPrompt'
import './XiaoyiAIPage.css'

export default function XiaoyiAIPage({ onBack, onNavigate }) {
  const { showToast } = useToast()
  const [xiaoyiStatus, setXiaoyiStatus] = useState('idle')
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [voiceText, setVoiceText] = useState('')
  const [showProfile, setShowProfile] = useState(false)
  const messagesEndRef = useRef(null)

  const { playing } = useVoicePlayer(voiceText)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const getTime = () => {
    const now = new Date()
    return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
  }

  const handleSend = async (prefillText) => {
    const text = (prefillText || input).trim()
    if (!text || isTyping) return

    const userMsg = { id: Date.now(), role: 'user', text, time: getTime() }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setIsTyping(true)
    setXiaoyiStatus('thinking')

    // 等一帧确保 thinking 状态先渲染
    await new Promise(r => setTimeout(r, 300))

    try {
      const data = await apiFetch('/api/chat', {
        method: 'POST',
        body: JSON.stringify({ message: text }),
      })
      const replyText = data.reply
      const isWarning = /胸痛|呼吸困难|意识模糊|持续高热|剧烈腹痛|昏厥|抽搐/.test(replyText) ||
                        /胸痛|呼吸困难|意识模糊|持续高热/.test(text)
      setMessages(prev => [...prev, { id: Date.now() + 1, role: 'ai', text: replyText, time: getTime() }])
      setXiaoyiStatus(isWarning ? 'warning' : 'speaking')
      setVoiceText(replyText)
      addConsultation(text, replyText)
    } catch {
      showToast('AI服务暂时不可用，请稍后再试')
      setXiaoyiStatus('idle')
    } finally {
      setIsTyping(false)
      setTimeout(() => setXiaoyiStatus('idle'), 3000)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const hasMessages = messages.length > 0

  return (
    <div className="xy-container">
      <TopBar title={`小医 AI健康助手${xiaoyiStatus === 'thinking' ? ' · 分析中' : xiaoyiStatus === 'speaking' ? ' · 回复中' : ''}`} onBack={onBack} />

      {showProfile && <HealthProfileCard onClose={() => setShowProfile(false)} />}

      <main className="xy-content">
        {/* 小医形象（紧凑） */}
        <div className={`xy-avatar-section ${hasMessages ? 'xy-avatar-compact' : ''}`}>
          <XiaoyiAvatar state={playing ? 'speaking' : xiaoyiStatus} size={hasMessages ? 64 : 160} />
        </div>

        {/* 健康档案按钮 */}
        <button className="xy-profile-btn" onClick={() => setShowProfile(true)}>
          🏥 我的健康档案
        </button>

        {/* 小医状态指示（始终显示） */}
        {!hasMessages && (
          <div className="xy-status-bar xy-status--idle-show">
            <span className="xy-status-text">随时为你提供健康参考</span>
          </div>
        )}

        {/* 欢迎区（无消息时展示） */}
        {!hasMessages && (
          <>
            <div className="xy-card">
              <h2 className="xy-title">你好，我是小医 👋</h2>
              <p className="xy-desc">可以帮助你整理症状、推荐科室、解读健康信息。</p>
              <p className="xy-notice">我是 AI 助手，{SAFETY_DISCLAIMER}</p>
            </div>

            <div className="xy-shortcuts">
              {[
                { icon:'🩺', label:'症状咨询', text:'我最近一直咳嗽' },
                { icon:'🤒', label:'感冒发烧', text:'我感冒发烧了怎么办' },
                { icon:'😰', label:'头痛恶心', text:'头痛还有点恶心' },
                { icon:'💊', label:'用药咨询', text:'咳嗽可以用什么药' },
              ].map(s => (
                <button key={s.label} className="xy-shortcut" onClick={() => handleSend(s.text)}>
                  <span className="xy-shortcut-icon">{s.icon}</span>
                  <span className="xy-shortcut-label">{s.label}</span>
                </button>
              ))}
            </div>

            <div className="xy-actions">
              <XiaoyiVoiceButton onStateChange={setXiaoyiStatus} onResult={(text) => handleSend(text)} />
            </div>
          </>
        )}

        {/* 小医状态指示（有消息时） */}
        {hasMessages && (
          <div className={`xy-status-bar ${xiaoyiStatus === 'thinking' ? 'xy-status--thinking' : xiaoyiStatus === 'speaking' ? 'xy-status--speaking' : ''}`}>
            {xiaoyiStatus === 'thinking' && <span className="xy-status-dot" />}
            <span className="xy-status-text">
              {xiaoyiStatus === 'thinking' && '🟡 小医正在分析...'}
              {playing && '🔊 小医正在回答...'}
              {xiaoyiStatus === 'speaking' && !playing && '🔵 小医正在回答'}
              {xiaoyiStatus === 'warning' && '⚠️ 需要关注'}
              {xiaoyiStatus === 'idle' && !playing && '🟢 小医在线'}
            </span>
          </div>
        )}

        {/* 聊天消息区（有消息时展示） */}
        {hasMessages && (
          <div className="xy-messages">
            {messages.map(msg => (
              <div key={msg.id} className={`xy-msg-row ${msg.role === 'user' ? 'xy-msg-row--user' : 'xy-msg-row--ai'}`}>
                {msg.role === 'ai' && (
                  <div className="xy-msg-avatar">
                    <XiaoyiAvatar state={xiaoyiStatus} size={28} />
                  </div>
                )}
                <div className={`xy-msg-bubble ${msg.role === 'user' ? 'xy-bubble--user' : 'xy-bubble--ai'}`}>
                  <div className="xy-bubble-text">{msg.text}</div>
                  <div className="xy-bubble-time">{msg.time}</div>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="xy-msg-row xy-msg-row--ai">
                <div className="xy-msg-avatar">
                  <XiaoyiAvatar state="thinking" size={28} />
                </div>
                <div className="xy-msg-bubble xy-bubble--ai xy-bubble--typing">
                  <span className="xy-typing-dot" />
                  <span className="xy-typing-dot" />
                  <span className="xy-typing-dot" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        )}
      </main>

      {/* 底部输入框 */}
      <div className="xy-input-bar">
        <input
          type="text"
          className="xy-input"
          placeholder="请输入你的健康问题"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isTyping}
        />
        <button
          className={`xy-send-btn ${input.trim() ? 'xy-send-btn--active' : ''}`}
          onClick={handleSend}
          disabled={isTyping || !input.trim()}
        >
          ➤
        </button>
      </div>

      <p className="xy-disclaimer">⚕️ 小医提供健康信息参考，不能替代医生诊断</p>
    </div>
  )
}
