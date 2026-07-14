import xiaoyiImg from '../assets/xiaoyi/WechatIMG454.jpg'
import './DynamicDoctorAvatar.css'

export default function DynamicDoctorAvatar({ state = 'idle', size = 64, onClick }) {
  const isWarning = state === 'warning'
  const isThinking = state === 'thinking'

  return (
    <div
      className={`dda-wrapper dda-${size} ${isThinking ? 'dda-thinking' : ''} ${isWarning ? 'dda-warning' : ''}`}
      onClick={onClick}
    >
      <div className={`dda-ring ${isThinking ? 'ring-pulse' : isWarning ? 'ring-orange' : state === 'result' ? 'ring-glow' : 'ring-blue'}`} />
      <div className={`dda-face ${state === 'idle' || state === 'report' ? 'float' : state === 'thinking' ? 'gentle-shake' : state === 'warning' ? 'warningShake' : 'cardFadeIn'}`}>
        <img src={xiaoyiImg} alt="小医" className="dda-img" />
      </div>
    </div>
  )
}
