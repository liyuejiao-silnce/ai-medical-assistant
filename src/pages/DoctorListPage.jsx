import { useState, useMemo } from 'react'
import TopBar from '../components/TopBar'
import Card from '../components/Card'
import { DOCTORS, DEPT_TABS } from '../data/mockData'
import './DoctorListPage.css'

export default function DoctorListPage({ onBack, onBooking, department = '全科' }) {
  // 找到匹配科室或默认全科
  const initialDept = DEPT_TABS.includes(department) ? department : '全科'
  const [activeDept, setActiveDept] = useState(initialDept)
  const doctors = useMemo(() => DOCTORS[activeDept] || DOCTORS['全科'], [activeDept])

  return (
    <div className="doctor-container">
      <TopBar title="推荐医生" onBack={onBack} />

      <main className="doctor-content">
        {/* 推荐说明 */}
        <Card className="doctor-intro-card">
          <div className="intro-row">
            <span className="intro-icon">🏥</span>
            <div>
              <p className="intro-title">根据你的情况，推荐以下 <strong>{activeDept}</strong> 医生</p>
              <p className="intro-desc">医生推荐仅供参考，请结合实际情况选择</p>
            </div>
          </div>
        </Card>

        {/* 科室筛选标签 */}
        <div className="dept-tabs">
          {DEPT_TABS.map((dept) => (
            <button
              key={dept}
              className={`dept-tab ${dept === activeDept ? 'dept-tab--active' : ''}`}
              onClick={() => setActiveDept(dept)}
            >
              {dept}
            </button>
          ))}
        </div>

        {/* 医生列表 */}
        <div className="doctor-list">
          {doctors.map((doc) => (
            <Card key={doc.name} className="doctor-card">
              <div className="doctor-header">
                <div className="doctor-avatar">👨‍⚕️</div>
                <div className="doctor-info">
                  <div className="doctor-name-row">
                    <span className="doctor-name">{doc.name}</span>
                    <span className="doctor-title">{doc.title}</span>
                  </div>
                  <div className="doctor-meta">
                    <span className="doctor-hospital">{doc.hospital}</span>
                    <span className="doctor-stats">
                      ⭐ {doc.rating} · {doc.patients.toLocaleString()} 人已咨询
                    </span>
                  </div>
                </div>
              </div>

              <div className="doctor-tags">
                {doc.tags.map((tag) => (
                  <span key={tag} className="doc-tag">{tag}</span>
                ))}
              </div>

              <div className="doctor-actions">
                <button
                  className="doc-btn doc-btn--primary"
                  onClick={() => onBooking && onBooking(doc, 'online')}
                >
                  💬 在线问诊
                </button>
                <button
                  className="doc-btn doc-btn--outline"
                  onClick={() => onBooking && onBooking(doc, 'appointment')}
                >
                  📅 预约挂号
                </button>
              </div>
            </Card>
          ))}
        </div>

        <p className="doctor-bottom-hint">⚠️ 医生推荐仅供参考，请结合实际情况选择</p>
      </main>
    </div>
  )
}
