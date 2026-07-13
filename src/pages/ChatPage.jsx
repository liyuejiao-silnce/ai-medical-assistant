import { useState, useRef, useEffect } from 'react'
import TopBar from '../components/TopBar'
import SafetyNotice from '../components/SafetyNotice'
import { useToast } from '../components/Toast'
import { WELCOME_MESSAGES, QUICK_CHIPS } from '../data/mockData'
import { SAFETY_DISCLAIMER } from '../data/aiPrompt'
import { apiUrl } from '../api'
import './ChatPage.css'

function getWelcome(topic) {
  if (topic === '症状咨询') return WELCOME_MESSAGES.symptom
  if (topic === '帮我选科室') return WELCOME_MESSAGES.dept
  return WELCOME_MESSAGES.default
}

export default function ChatPage({ onBack, initialTopic, onGenerateResult }) {
  const { showToast } = useToast()
  const [messages, setMessages] = useState(() => [
    { id: 0, role: 'ai', text: getWelcome(initialTopic).text, time: '' },
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const lastUserMsgRef = useRef('')
  const chatHistoryRef = useRef([])
  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const getTime = () => {
    const now = new Date()
    return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
  }

  // 调用后端 API 获取 AI 回复
  const fetchAIReply = async (userMessage) => {
    setIsTyping(true)
    try {
      const res = await fetch(apiUrl('/api/chat'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage }),
      })
      const data = await res.json()
      setMessages((prev) => {
        const aiMsg = { id: Date.now(), role: 'ai', text: data.reply, time: getTime() }
        const next = [...prev, aiMsg]
        chatHistoryRef.current = next.filter((m) => m.id !== 0)
        return next
      })
    } catch {
      showToast('网络异常，请检查后端服务是否已启动')
    } finally {
      setIsTyping(false)
    }
  }

  // 生成就医建议
  const handleGenerate = async () => {
    const msg = lastUserMsgRef.current
    if (!msg || isGenerating) return

    setIsGenerating(true)
    try {
      const res = await fetch(apiUrl('/api/medical-result'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: msg }),
      })
      const data = await res.json()
      onGenerateResult({
        medicalData: data,
        lastMessage: msg,
        chatHistory: chatHistoryRef.current,
      })
    } catch {
      showToast('网络异常，请检查后端服务是否已启动')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleSend = (text) => {
    const msgText = text || input.trim()
    if (!msgText) {
      showToast('请先描述你的症状或问题')
      return
    }
    if (isTyping) return

    lastUserMsgRef.current = msgText
    const userMsg = { id: Date.now(), role: 'user', text: msgText, time: getTime() }
    setMessages((prev) => {
      const next = [...prev, userMsg]
      chatHistoryRef.current = next.filter((m) => m.id !== 0) // 排除欢迎语
      return next
    })
    setInput('')
    fetchAIReply(msgText)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="chat-container">
      <TopBar title="AI 健康助手" onBack={onBack} />
      <SafetyNotice text="🛡️ 对话已加密 · 你的隐私信息受到严格保护" />

      <div className="chat-messages">
        {messages.map((msg) => (
          <div key={msg.id} className={`message-row ${msg.role === 'user' ? 'message-row--user' : 'message-row--ai'}`}>
            {msg.role === 'ai' && <div className="message-avatar">🤖</div>}
            <div className={`message-bubble ${msg.role === 'user' ? 'bubble--user' : 'bubble--ai'}`}>
              <div className="bubble-text">{msg.text}</div>
              {msg.time && <div className="bubble-time">{msg.time}</div>}
            </div>
            {msg.role === 'user' && <div className="message-avatar message-avatar--user">👤</div>}
          </div>
        ))}

        {isTyping && (
          <div className="message-row message-row--ai">
            <div className="message-avatar">🤖</div>
            <div className="message-bubble bubble--ai bubble--typing">
              <span className="typing-dot"></span>
              <span className="typing-dot"></span>
              <span className="typing-dot"></span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {messages.length <= 1 && !isTyping && (
        <div className="chat-quick-chips">
          {QUICK_CHIPS.map((chip) => (
            <button key={chip} className="quick-chip" onClick={() => handleSend(chip)}>{chip}</button>
          ))}
        </div>
      )}

      {messages.length > 1 && !isTyping && (
        <div className="chat-generate-bar">
          <button
            className={`generate-btn ${isGenerating ? 'generate-btn--loading' : ''}`}
            onClick={handleGenerate}
            disabled={isGenerating}
          >
            {isGenerating ? '⏳ 生成中...' : '📋 生成就医建议'}
          </button>
        </div>
      )}

      <div className="chat-input-bar">
        <input
          type="text"
          className="chat-input"
          placeholder="输入你的症状或问题…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button
          className={`chat-send-btn ${input.trim() ? 'chat-send-btn--active' : ''}`}
          onClick={() => handleSend()}
          disabled={isTyping}
        >➤</button>
      </div>

      <p className="chat-disclaimer">⚕️ {SAFETY_DISCLAIMER}</p>
    </div>
  )
}
