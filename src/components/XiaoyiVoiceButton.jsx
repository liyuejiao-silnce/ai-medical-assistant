import { useState, useRef, useCallback } from 'react'
import './XiaoyiVoiceButton.css'

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition

export default function XiaoyiVoiceButton({ onStateChange, onResult }) {
  const [status, setStatus] = useState('idle') // idle | listening | unsupported
  const recognitionRef = useRef(null)

  const isSupported = !!SpeechRecognition

  const startListening = useCallback(() => {
    if (!SpeechRecognition) {
      setStatus('unsupported')
      setTimeout(() => setStatus('idle'), 2000)
      return
    }

    const recognition = new SpeechRecognition()
    recognition.lang = 'zh-CN'
    recognition.interimResults = false
    recognition.maxAlternatives = 1

    recognition.onstart = () => {
      setStatus('listening')
      onStateChange && onStateChange('listening')
    }

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript
      onResult && onResult(text)
    }

    recognition.onerror = (event) => {
      console.warn('[语音] 识别错误:', event.error)
      setStatus('idle')
      onStateChange && onStateChange('idle')
    }

    recognition.onend = () => {
      setStatus('idle')
      onStateChange && onStateChange('idle')
    }

    recognitionRef.current = recognition
    recognition.start()
  }, [onStateChange, onResult])

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
    }
    setStatus('idle')
    onStateChange && onStateChange('idle')
  }, [onStateChange])

  const handleClick = () => {
    if (status === 'listening') {
      stopListening()
    } else {
      startListening()
    }
  }

  if (!isSupported) {
    return (
      <button className="xvb-btn xvb-btn--disabled" disabled>
        <span className="xvb-icon">🎤</span>
        <span className="xvb-label">当前浏览器不支持语音输入</span>
      </button>
    )
  }

  return (
    <button className={`xvb-btn ${status === 'listening' ? 'xvb-btn--active' : ''}`} onClick={handleClick}>
      <span className="xvb-icon">🎤</span>
      <span className="xvb-label">
        {status === 'listening' ? '正在聆听...' : '点击语音咨询'}
      </span>
      {status === 'listening' && <span className="xvb-wave" />}
    </button>
  )
}
