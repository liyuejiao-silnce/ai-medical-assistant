import { useState } from 'react'
import TopBar from '../components/TopBar'
import Card from '../components/Card'
import PrimaryButton from '../components/PrimaryButton'
import { useToast } from '../components/Toast'
import { addMessage } from '../data/mockData'
import './VisitReminderPage.css'

const REMIND_TIMES = [
  { key: '15', label: '提前 15 分钟' },
  { key: '30', label: '提前 30 分钟' },
  { key: '60', label: '提前 1 小时' },
  { key: '120', label: '提前 2 小时' },
]

const METHODS = [
  { key: 'app', label: 'App 消息提醒', available: true },
  { key: 'sms', label: '短信提醒', available: false },
  { key: 'phone', label: '电话提醒', available: false },
]

export default function VisitReminderPage({ onBack, hospital, appointment }) {
  const { showToast } = useToast()
  const h = hospital || appointment || {}
  const apt = appointment || {}
  const [remindTime, setRemindTime] = useState('30')
  const [methods, setMethods] = useState(['app'])
  const [note, setNote] = useState('')
  const [saved, setSaved] = useState(false)

  const toggleMethod = (key) => {
    if (!METHODS.find(m => m.key === key)?.available) return
    setMethods(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key])
  }

  const handleSave = () => {
    const reminder = {
      id: 'rmd' + Date.now(),
      hospitalName: h.name || h.hospital || apt.doctorName + '的就诊医院',
      doctorName: apt.doctorName || '',
      department: apt.department || h.department || '',
      appointmentTime: apt.appointmentTime || '',
      remindTime,
      methods,
      note,
      createdAt: new Date().toLocaleString('zh-CN'),
    }
    try {
      const existing = JSON.parse(localStorage.getItem('visitReminders') || '[]')
      existing.unshift(reminder)
      localStorage.setItem('visitReminders', JSON.stringify(existing))
    } catch {}

    addMessage({
      type: 'appointment',
      title: '到院提醒已设置',
      content: `系统将在就诊前${REMIND_TIMES.find(r=>r.key===remindTime)?.label||'30分钟'}提醒你提前出发前往${reminder.hospitalName}。`,
      relatedId: '',
      actionText: '查看预约',
      status: '已提醒',
    })

    setSaved(true)
    showToast('到院提醒已设置')
  }

  if (saved) {
    return (
      <div className="vr-container">
        <TopBar title="到院提醒" onBack={onBack} />
        <main className="vr-content">
          <div className="vr-success">
            <span className="vr-success-icon">✅</span>
            <h2 className="vr-success-title">提醒已设置</h2>
            <p className="vr-success-desc">系统将在就诊前提醒你提前出发</p>
            <Card>
              <div className="vr-info-row"><span>医院</span><strong>{h.name || h.hospital || ''}</strong></div>
              {apt.doctorName && <div className="vr-info-row"><span>医生</span><strong>{apt.doctorName}</strong></div>}
              {apt.appointmentTime && <div className="vr-info-row"><span>就诊时间</span><strong>{apt.appointmentTime}</strong></div>}
              <div className="vr-info-row"><span>提醒时间</span><strong>{REMIND_TIMES.find(r=>r.key===remindTime)?.label}</strong></div>
            </Card>
            <PrimaryButton onClick={onBack}>返回</PrimaryButton>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="vr-container">
      <TopBar title="到院提醒" onBack={onBack} />
      <main className="vr-content">
        {/* 预约信息 */}
        <Card>
          <h3 className="vr-section-title">📅 就诊信息</h3>
          {apt.doctorName && <p className="vr-name">{apt.doctorName} · {apt.doctorTitle || ''}</p>}
          <p className="vr-meta">{h.name || h.hospital || ''} · {apt.department || h.department || ''}</p>
          {apt.appointmentTime && <p className="vr-meta">就诊时间：{apt.appointmentTime}</p>}
          {apt.patientName && <p className="vr-meta">就诊人：{apt.patientName}</p>}
        </Card>

        {/* 提醒时间 */}
        <Card>
          <h3 className="vr-section-title">⏰ 提醒时间</h3>
          <div className="vr-time-options">
            {REMIND_TIMES.map(t => (
              <button key={t.key} className={`vr-time-btn ${remindTime===t.key?'vr-time-btn--active':''}`}
                onClick={()=>setRemindTime(t.key)}>{t.label}</button>
            ))}
          </div>
        </Card>

        {/* 提醒方式 */}
        <Card>
          <h3 className="vr-section-title">📢 提醒方式</h3>
          {METHODS.map(m => (
            <div key={m.key} className={`vr-method-row ${!m.available?'vr-method-row--disabled':''}`}
              onClick={()=>toggleMethod(m.key)}>
              <span className="vr-method-label">{m.label}</span>
              {!m.available && <span className="vr-method-badge">即将上线</span>}
              <span className={`vr-checkbox ${methods.includes(m.key)?'vr-checkbox--checked':''}`} />
            </div>
          ))}
        </Card>

        {/* 备注 */}
        <Card>
          <h3 className="vr-section-title">📝 备注</h3>
          <textarea className="vr-textarea" placeholder="可填写就诊前需要准备的事项" value={note} onChange={e=>setNote(e.target.value)} rows={3} />
        </Card>
      </main>

      <div className="vr-bottom">
        <PrimaryButton onClick={handleSave}>💾 保存提醒</PrimaryButton>
      </div>
    </div>
  )
}
