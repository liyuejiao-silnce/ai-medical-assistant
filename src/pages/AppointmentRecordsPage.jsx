import { useState, useMemo } from 'react'
import TopBar from '../components/TopBar'
import { loadAppointments } from '../data/mockData'
import './AppointmentRecordsPage.css'

const STATUS_TABS = ['全部', '待就诊', '已完成', '已取消']
const STATUS_COLOR = { '待就诊': '#4A90D9', '已完成': '#52C41A', '已取消': '#CCCCCC' }

export default function AppointmentRecordsPage({ onBack, onViewDetail }) {
  const all = loadAppointments()
  const [filter, setFilter] = useState('全部')
  const list = useMemo(() => filter==='全部' ? all : all.filter(a=>a.status===filter), [all,filter])

  return (
    <div className="ar-container">
      <TopBar title="我的预约" onBack={onBack} />
      <main className="ar-content">
        <div className="ar-tabs">
          {STATUS_TABS.map(t => (
            <button key={t} className={`ar-tab ${t===filter?'ar-tab--active':''}`} onClick={()=>setFilter(t)}>{t}</button>
          ))}
        </div>
        {list.length===0 ? <p className="ar-empty">暂无预约记录</p> : (
          <div className="ar-list">
            {list.map(a => (
              <div key={a.id} className="ar-item" onClick={()=>onViewDetail&&onViewDetail(a.id)}>
                <div className="ar-header">
                  <span className="ar-name">{a.doctorName} <span className="ar-title-badge">{a.doctorTitle}</span></span>
                  <span className="ar-status" style={{color:STATUS_COLOR[a.status]}}>{a.status}</span>
                </div>
                <p className="ar-meta">{a.hospital} · {a.department}</p>
                <p className="ar-time">📅 {a.appointmentTime}</p>
                <p className="ar-patient">👤 {a.patientName} · {a.appointmentType} · ¥{a.fee}</p>
                <span className="ar-link">查看详情 →</span>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
