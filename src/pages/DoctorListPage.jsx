import { useState, useMemo } from 'react'
import TopBar from '../components/TopBar'
import BottomNav from '../components/BottomNav'
import Card from '../components/Card'
import EmptyState from '../components/EmptyState'
import { ALL_DOCTORS, DEPT_TABS } from '../data/mockData'
import { getSavedCity } from '../data/locationUtils'
import './DoctorListPage.css'

const SORT_OPTIONS = ['综合排序', '评分最高', '接诊最多', '价格最低']

export default function DoctorListPage({ onBack, onNavigate, onBooking, onDetail, onAppointment, department = '全部' }) {
  const currentCity = getSavedCity()
  const [search, setSearch] = useState('')
  const [activeDept, setActiveDept] = useState(DEPT_TABS.includes(department) ? department : '全部')
  const [sortBy, setSortBy] = useState('综合排序')

  const filtered = useMemo(() => {
    let list = ALL_DOCTORS.filter(d => d.city === currentCity)
    if (activeDept !== '全部') list = list.filter((d) => d.department === activeDept)
    if (search.trim()) {
      const kw = search.trim().toLowerCase()
      list = list.filter((d) =>
        d.name.includes(kw) || d.hospital.includes(kw) || d.department.includes(kw) || d.specialties.some((s) => s.includes(kw))
      )
    }
    switch (sortBy) {
      case '评分最高': list = [...list].sort((a, b) => b.rating - a.rating); break
      case '接诊最多': list = [...list].sort((a, b) => b.consultCount - a.consultCount); break
      case '价格最低': list = [...list].sort((a, b) => a.price - b.price); break
      default: break // 综合排序保持原始
    }
    return list
  }, [activeDept, search, sortBy])

  return (
    <div className="doctor-container">
      <TopBar title="找医生" onBack={onBack} />

      <main className="doctor-content">
        {/* 当前城市 */}
        <div className="doctor-city-bar" onClick={() => onNavigate('location')}>
          <span>📍 {currentCity}</span>
          <span className="doctor-city-switch">切换 ›</span>
        </div>

        {/* 搜索框 */}
        <div className="doctor-search">
          <span className="doctor-search-icon">🔍</span>
          <input
            type="text"
            className="doctor-search-input"
            placeholder="搜索医生 / 医院 / 科室"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* 科室筛选 */}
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

        {/* 排序 + 结果数 */}
        <div className="doctor-toolbar">
          <span className="doctor-count">共 {filtered.length} 位医生</span>
          <div className="sort-row">
            {SORT_OPTIONS.map((opt) => (
              <button
                key={opt}
                className={`sort-btn ${opt === sortBy ? 'sort-btn--active' : ''}`}
                onClick={() => setSortBy(opt)}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* 医生列表 */}
        <div className="doctor-list">
          {filtered.map((doc) => (
            <Card key={doc.id} className="doctor-card">
              <div className="doctor-header">
                <div className="doctor-avatar">{doc.avatar}</div>
                <div className="doctor-info">
                  <div className="doctor-name-row">
                    <span className="doctor-name">{doc.name}</span>
                    <span className="doctor-title-badge">{doc.title}</span>
                  </div>
                  <p className="doctor-hospital-row">{doc.hospital} · {doc.department}</p>
                  <p className="doctor-stats-row">
                    ⭐ {doc.rating} · {doc.consultCount.toLocaleString()}人咨询 · 好评率 {doc.goodRate}
                  </p>
                </div>
              </div>

              <div className="doctor-tags">
                {doc.tags.map((t) => (
                  <span key={t} className="doc-tag doc-tag--highlight">{t}</span>
                ))}
                {doc.specialties.slice(0, 4).map((s) => (
                  <span key={s} className="doc-tag">{s}</span>
                ))}
              </div>

              <div className="doctor-actions">
                <button className="doc-btn doc-btn--outline" onClick={() => onDetail && onDetail(doc)}>
                  📋 详情
                </button>
                <button className="doc-btn doc-btn--primary" onClick={() => onBooking && onBooking(doc, 'online')}>
                  💬 咨询
                </button>
                <button className="doc-btn doc-btn--outline" onClick={() => onAppointment && onAppointment(doc)}>
                  📅 预约
                </button>
              </div>
            </Card>
          ))}
        </div>

        {filtered.length === 0 && (
          <EmptyState icon="🔍" text={`${currentCity}暂无相关医生，可切换城市或更换科室`} />
        )}

        <p className="doctor-bottom-hint">⚠️ 医生推荐仅供参考，请结合实际情况选择</p>
      </main>
      <BottomNav active="doctors" onNavigate={onNavigate} />
    </div>
  )
}
