import './DynamicDoctorAvatar.css'

const STATE_CONFIG = {
  idle: { emoji: '😊', ringClass: 'ring-blue', animClass: 'float', badge: '在线' },
  thinking: { emoji: '🤔', ringClass: 'ring-pulse', animClass: 'gentle-shake', badge: '分析中' },
  result: { emoji: '😊', ringClass: 'ring-glow', animClass: 'cardFadeIn', badge: '已就绪' },
  warning: { emoji: '😟', ringClass: 'ring-orange', animClass: 'warningShake', badge: '需关注' },
  report: { emoji: '📋', ringClass: 'ring-blue', animClass: 'float', badge: '报告' },
}

export default function DynamicDoctorAvatar({ state = 'idle', size = 64, onClick }) {
  const config = STATE_CONFIG[state] || STATE_CONFIG.idle

  return (
    <div className={`dda-wrapper dda-${size}`} onClick={onClick}>
      <div className={`dda-ring ${config.ringClass}`} />
      <div className={`dda-face ${config.animClass}`}>
        <span className="dda-emoji">{config.emoji}</span>
      </div>
    </div>
  )
}

export { STATE_CONFIG }
