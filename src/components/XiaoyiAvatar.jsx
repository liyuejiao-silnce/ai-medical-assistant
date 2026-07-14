import { useState, useEffect, useRef } from 'react'
import xiaoyiImg from '../assets/xiaoyi/WechatIMG454.jpg'
import './XiaoyiAvatar.css'

// 状态图片映射（部分图片可能不存在，自动回退到 xiaoyi.png）
const IMG_MAP = {
  idle:       xiaoyiImg,
  listening:  xiaoyiImg,
  thinking:   xiaoyiImg,
  speaking:   xiaoyiImg,
  warning:    xiaoyiImg,
}

const STATE_CONFIG = {
  idle:      { text:'🟢 小医在线',        animClass:'xa-float',   ringClass:'' },
  listening: { text:'🎤 小医正在聆听...',  animClass:'xa-listen',  ringClass:'ring-wave' },
  thinking:  { text:'🤔 小医正在分析...',  animClass:'xa-shake',   ringClass:'ring-pulse' },
  speaking:  { text:'🔊 小医正在回答...',  animClass:'xa-glow',    ringClass:'ring-breathe' },
  warning:   { text:'⚠️ 需要关注',         animClass:'xa-warning', ringClass:'ring-warn' },
}

export default function XiaoyiAvatar({ state = 'idle', size = 160 }) {
  const s = STATE_CONFIG[state] || STATE_CONFIG.idle
  const [speakFrame, setSpeakFrame] = useState(0)
  const blinkRef = useRef(null)

  // speaking 帧切换
  useEffect(() => {
    if (state !== 'speaking') { setSpeakFrame(0); return }
    const timer = setInterval(() => setSpeakFrame(f => f === 0 ? 1 : 0), 500)
    return () => clearInterval(timer)
  }, [state])

  // 随机眨眼
  useEffect(() => {
    const scheduleBlink = () => {
      const delay = 3000 + Math.random() * 4000
      blinkRef.current = setTimeout(() => {
        const ring = document.querySelector(`[data-xiaoyi="${state}"] .xa-ring`)
        if (ring) {
          ring.classList.add('xa-blink')
          setTimeout(() => ring.classList.remove('xa-blink'), 200)
        }
        scheduleBlink()
      }, delay)
    }
    scheduleBlink()
    return () => clearTimeout(blinkRef.current)
  }, [state])

  const imgSrc = IMG_MAP[state] || xiaoyiImg

  return (
    <div className="xa-wrapper" style={{ width: size, height: size }} data-xiaoyi={state}>
      <div className={`xa-ring ${s.animClass} ${s.ringClass}`}>
        <img src={speakFrame === 1 ? imgSrc : imgSrc} alt="小医" className="xa-img" />
        {state === 'thinking' && (
          <div className="xa-dots">
            <span className="xa-dot" /><span className="xa-dot" /><span className="xa-dot" />
          </div>
        )}
        {state === 'listening' && <div className="xa-wave-ring" />}
      </div>
      <div className={`xa-badge ${state === 'thinking' ? 'xa-badge--think' : state === 'warning' ? 'xa-badge--warn' : ''}`}>
        {s.text}
      </div>
    </div>
  )
}
