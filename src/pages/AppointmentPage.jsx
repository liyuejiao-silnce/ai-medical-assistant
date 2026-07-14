import { useState } from 'react'
import TopBar from '../components/TopBar'
import Card from '../components/Card'
import PrimaryButton from '../components/PrimaryButton'
import './AppointmentPage.css'

const TYPES = [
  { key: '普通门诊', label: '普通门诊', desc: '适合初诊或常见问题', price: 30 },
  { key: '专家门诊', label: '专家门诊', desc: '由副主任及以上医师接诊', price: 50 },
  { key: '复诊挂号', label: '复诊挂号', desc: '已有就诊记录的复诊', price: 20 },
]

export default function AppointmentPage({ onBack, onNext, doctor }) {
  const [selectedType, setSelectedType] = useState('普通门诊')
  const doc = doctor || {}

  return (
    <div className="apt-container">
      <TopBar title="预约挂号" onBack={onBack} />
      <main className="apt-content">
        <Card>
          <div className="apt-doctor-row">
            <span className="apt-avatar">{doc.avatar || '👨‍⚕️'}</span>
            <div className="apt-doctor-info">
              <div className="apt-name-row">
                <span className="apt-name">{doc.name || '医生'}</span>
                <span className="apt-title-badge">{doc.title || ''}</span>
              </div>
              <p className="apt-hospital">{doc.hospital || ''} · {doc.department || '全科'}</p>
            </div>
          </div>
          {(doc.specialties || []).length > 0 && (
            <div className="apt-tags">
              {(doc.specialties || []).slice(0,4).map(s => <span key={s} className="apt-tag">{s}</span>)}
            </div>
          )}
        </Card>

        <Card>
          <h3 className="apt-section-title">📋 挂号类型</h3>
          <div className="apt-type-list">
            {TYPES.map(t => (
              <div key={t.key} className={`apt-type-item ${selectedType===t.key?'apt-type-item--active':''}`} onClick={()=>setSelectedType(t.key)}>
                <div className="apt-type-info">
                  <span className="apt-type-label">{t.label}</span>
                  <span className="apt-type-desc">{t.desc}</span>
                </div>
                <div className="apt-type-right">
                  <span className="apt-type-price">¥{t.price}</span>
                  <span className={`apt-radio ${selectedType===t.key?'apt-radio--checked':''}`} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="apt-notice-card">
          <h3 className="apt-section-title">📝 就诊说明</h3>
          <ul className="apt-notice-list">
            <li>请按预约时间提前 15 分钟到院</li>
            <li>如需取消，请至少提前 2 小时</li>
            <li>AI建议仅供参考，最终以医生诊断为准</li>
          </ul>
        </Card>
      </main>

      <div className="apt-bottom">
        <PrimaryButton onClick={() => onNext && onNext(selectedType)}>
          📅 选择就诊时间
        </PrimaryButton>
      </div>
    </div>
  )
}
