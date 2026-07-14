import { useState } from 'react'
import TopBar from '../components/TopBar'
import Card from '../components/Card'
import PrimaryButton from '../components/PrimaryButton'
import './HospitalRoutePage.css'

const TRAVEL_MODES = [
  { key: 'drive', icon: '🚗', label: '驾车' },
  { key: 'bus', icon: '🚌', label: '公交' },
  { key: 'walk', icon: '🚶', label: '步行' },
]

const MOCK_ROUTES = {
  drive: { time: '18 分钟', dist: '5.2km', desc: '经由主干道，建议提前出发避开高峰' },
  bus: { time: '35 分钟', dist: '6.1km', desc: '乘坐地铁/公交，需换乘 1 次' },
  walk: { time: '58 分钟', dist: '4.8km', desc: '适合距离较近时选择，沿途有便利店和药店' },
}

export default function HospitalRoutePage({ onBack, onSetReminder, hospital, appointment }) {
  const [mode, setMode] = useState('drive')
  const route = MOCK_ROUTES[mode]
  const h = hospital || appointment || {}

  return (
    <div className="hrp-container">
      <TopBar title="到院路线" onBack={onBack} />
      <main className="hrp-content">
        {/* 医院信息 */}
        <Card>
          <div className="hrp-hospital-row">
            <span className="hrp-icon">🏥</span>
            <div>
              <p className="hrp-name">{h.name || h.hospital || h.doctorName + '的就诊医院'}</p>
              <p className="hrp-meta">{h.level || ''} · {h.department || ''} · {h.city || ''}</p>
              <p className="hrp-addr">📍 {h.address || h.hospital || ''}</p>
              {h.phone && <p className="hrp-phone">📞 {h.phone}</p>}
            </div>
          </div>
        </Card>

        {/* 出行方式 */}
        <div className="hrp-mode-tabs">
          {TRAVEL_MODES.map(m => (
            <button key={m.key} className={`hrp-mode-tab ${mode===m.key?'hrp-mode-tab--active':''}`}
              onClick={()=>setMode(m.key)}>
              <span>{m.icon}</span> {m.label}
            </button>
          ))}
        </div>

        {/* 路线信息 */}
        <Card>
          <h3 className="hrp-section-title">📍 路线信息</h3>
          <div className="hrp-route-stats">
            <div className="hrp-stat"><span className="hrp-stat-num">{route.time}</span><span className="hrp-stat-label">预计时间</span></div>
            <div className="hrp-stat"><span className="hrp-stat-num">{route.dist}</span><span className="hrp-stat-label">距离</span></div>
          </div>
          <p className="hrp-route-desc">{route.desc}</p>
        </Card>

        {/* 到院提醒 */}
        <Card className="hrp-reminder-card">
          <h3 className="hrp-section-title">⏰ 到院提醒</h3>
          <p className="hrp-reminder-text">建议提前 30 分钟到院取号</p>
          <p className="hrp-reminder-meta">
            {appointment?.appointmentTime
              ? `预约时间：${appointment.appointmentTime}`
              : '如有预约，请根据预约时间提前出发'}
          </p>
          <PrimaryButton onClick={() => onSetReminder && onSetReminder(h, appointment)}>
            🔔 设置到院提醒
          </PrimaryButton>
        </Card>

        {/* 就诊提示 */}
        <Card className="hrp-notice-card">
          <h3 className="hrp-section-title">📋 就诊提示</h3>
          <ul className="hrp-notice-list">
            <li>请携带身份证或医保卡</li>
            <li>到院后按医院指引取号</li>
            <li>如无法按时就诊，请及时取消预约</li>
            <li>如有明显不适，请及时联系医院或急诊</li>
          </ul>
        </Card>
      </main>
    </div>
  )
}
