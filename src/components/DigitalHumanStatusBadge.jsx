import './DigitalHumanStatusBadge.css'

const BADGE_MAP = {
  idle: { text:'在线', cls:'' },
  thinking: { text:'分析中', cls:'badge-pulse' },
  result: { text:'已就绪', cls:'' },
  warning: { text:'需关注', cls:'badge-orange' },
  report: { text:'报告', cls:'' },
}

export default function DigitalHumanStatusBadge({ state = 'idle' }) {
  const b = BADGE_MAP[state] || BADGE_MAP.idle
  return (
    <span className={`dhb-badge ${b.cls}`}>
      <span className="dhb-dot" /> {b.text}
    </span>
  )
}
