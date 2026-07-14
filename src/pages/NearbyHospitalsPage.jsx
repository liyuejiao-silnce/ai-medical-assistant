import { useState, useMemo } from 'react'
import TopBar from '../components/TopBar'
import Card from '../components/Card'
import EmptyState from '../components/EmptyState'
import { ALL_HOSPITALS, LEVEL_TABS } from '../data/hospitals'
import { getSavedCity } from '../data/locationUtils'
import './NearbyHospitalsPage.css'

export default function NearbyHospitalsPage({ onBack, onViewHospital, onFindDoctors }) {
  const currentCity = getSavedCity()
  const [search, setSearch] = useState('')
  const [levelFilter, setLevelFilter] = useState('全部')

  const filtered = useMemo(() => {
    let list = ALL_HOSPITALS.filter(h => h.city === currentCity)
    if (levelFilter !== '全部') list = list.filter(h => h.level === levelFilter)
    if (search.trim()) {
      const kw = search.trim().toLowerCase()
      list = list.filter(h => h.name.toLowerCase().includes(kw) || h.address.includes(kw))
    }
    return list
  }, [currentCity, levelFilter, search])

  return (
    <div className="nhp-container">
      <TopBar title="附近医院" onBack={onBack} />
      <main className="nhp-content">
        <div className="nhp-city-bar">
          <span>📍 {currentCity}</span>
        </div>
        <div className="nhp-search">
          <span className="nhp-search-icon">🔍</span>
          <input className="nhp-search-input" placeholder="搜索医院名称" value={search} onChange={e=>setSearch(e.target.value)} />
        </div>
        <div className="nhp-level-tabs">
          {LEVEL_TABS.map(l => (
            <button key={l} className={`nhp-level-tab ${l===levelFilter?'nhp-level-tab--active':''}`} onClick={()=>setLevelFilter(l)}>{l}</button>
          ))}
        </div>
        {filtered.length===0 ? (
          <EmptyState icon="🏥" text={`${currentCity}暂无医院数据，可切换城市查看`} />
        ) : (
          <div className="nhp-list">
            {filtered.map(h => (
              <Card key={h.id} className="nhp-card">
                <div className="nhp-card-header">
                  <span className="nhp-icon">🏥</span>
                  <div className="nhp-info">
                    <div className="nhp-name-row">
                      <span className="nhp-name">{h.name}</span>
                      <span className="nhp-level">{h.level}</span>
                    </div>
                    <p className="nhp-meta">{h.type} · ⭐{h.rating} · {h.distance}</p>
                    <p className="nhp-addr">{h.address}</p>
                  </div>
                </div>
                <div className="nhp-tags">
                  {h.tags.map(t=><span key={t} className="nhp-tag">{t}</span>)}
                </div>
                <div className="nhp-depts">
                  {h.departments.slice(0,5).map(d=><span key={d} className="nhp-dept">{d}</span>)}
                </div>
                <div className="nhp-actions">
                  <button className="nhp-btn nhp-btn--outline" onClick={()=>onViewHospital&&onViewHospital(h)}>📋 详情</button>
                  <button className="nhp-btn nhp-btn--primary" onClick={()=>onFindDoctors&&onFindDoctors(h)}>👨‍⚕️ 找医生</button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
