import DynamicDoctorAvatar from './DynamicDoctorAvatar'
import DigitalHumanStatusBadge from './DigitalHumanStatusBadge'
import './DigitalHumanCard.css'

const STATE_TEXT = {
  idle: '你好，我是小医，可以帮你整理症状、推荐科室、解读报告',
  thinking: '我正在分析你的描述...',
  result: '我已为你整理好就医建议',
  warning: '你的情况可能需要及时就医',
  report: '我已帮你整理报告重点',
}

export default function DigitalHumanCard({ state = 'idle', onTalk, onIntro }) {
  return (
    <div className={`dhc-card ${state === 'warning' ? 'dhc-card--warning' : ''}`}>
      <div className="dhc-body">
        <DynamicDoctorAvatar state={state} size={64} onClick={onIntro} />
        <div className="dhc-info">
          <div className="dhc-name-row">
            <span className="dhc-name">小医</span>
            <DigitalHumanStatusBadge state={state} />
          </div>
          <p className="dhc-role">AI数字健康助手</p>
          <p className="dhc-text">{STATE_TEXT[state] || STATE_TEXT.idle}</p>
        </div>
      </div>
      {onTalk && (
        <button className="dhc-talk-btn" onClick={onTalk}>
          💬 和小医聊聊
        </button>
      )}
    </div>
  )
}
