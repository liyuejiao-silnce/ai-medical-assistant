import { useState, useMemo } from 'react'
import TopBar from '../components/TopBar'
import Card from '../components/Card'
import EmptyState from '../components/EmptyState'
import { ALL_DOCTORS } from '../data/mockData'
import './HospitalDoctorsPage.css'

export default function HospitalDoctorsPage({ onBack, onBooking, onDetail, onAppointment, hospital }) {
  const h = hospital || {}
  const [activeDept, setActiveDept] = useState('全部')
  const allDepts = ['全部', ...(h.departments || [])]

  const doctors = useMemo(() => {
    let list = ALL_DOCTORS.filter(d => d.hospital === h.name)
    if (activeDept !== '全部') list = list.filter(d => d.department === activeDept)
    return list
  }, [h.name, activeDept])

  return (
    <div className="hdp-container">
      <TopBar title={h.name || '医院医生'} onBack={onBack} />
      <main className="hdp-content">
        <div className="hdp-hospital-bar">
          <span>🏥 {h.name}</span>
          <span className="hdp-hospital-meta">{h.level} · ⭐{h.rating}</span>
        </div>
        <div className="hdp-dept-tabs">
          {allDepts.map(d => (
            <button key={d} className={`hdp-dept-tab ${d===activeDept?'hdp-dept-tab--active':''}`}
              onClick={()=>setActiveDept(d)}>{d}</button>
          ))}
        </div>
        {doctors.length===0 ? (
          <EmptyState icon="👨‍⚕️" text="该科室暂无匹配医生" />
        ) : (
          <div className="hdp-list">
            {doctors.map(doc => (
              <Card key={doc.id} className="hdp-card">
                <div className="hdp-doc-header">
                  <div className="hdp-avatar">{doc.avatar}</div>
                  <div className="hdp-doc-info">
                    <div className="hdp-name-row">
                      <span className="hdp-name">{doc.name}</span>
                      <span className="hdp-title">{doc.title}</span>
                    </div>
                    <p className="hdp-meta">{doc.department} · ⭐{doc.rating} · {doc.consultCount}人咨询</p>
                  </div>
                </div>
                <div className="hdp-tags">
                  {doc.specialties.slice(0,4).map(s=><span key={s} className="hdp-tag">{s}</span>)}
                </div>
                <div className="hdp-actions">
                  <button className="hdp-btn hdp-btn--outline" onClick={()=>onDetail&&onDetail(doc)}>📋 详情</button>
                  <button className="hdp-btn hdp-btn--primary" onClick={()=>onBooking&&onBooking(doc,'online')}>💬 咨询</button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
