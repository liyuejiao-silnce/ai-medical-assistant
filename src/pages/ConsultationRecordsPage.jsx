import TopBar from '../components/TopBar'
import { loadRecords } from '../data/mockData'
import './ConsultationRecordsPage.css'

const STATUS_COLOR = { '待回复': '#F0A860', '已回复': '#4A90D9', '已完成': '#52C41A' }

export default function ConsultationRecordsPage({ onBack, onViewRecord }) {
  const records = loadRecords()

  return (
    <div className="cr-container">
      <TopBar title="问诊记录" onBack={onBack} />

      <main className="cr-content">
        {records.length === 0 ? (
          <p className="cr-empty">暂无问诊记录</p>
        ) : (
          <div className="cr-list">
            {records.map((r) => (
              <div key={r.id} className="cr-item" onClick={() => onViewRecord && onViewRecord(r.id)}>
                <div className="cr-header">
                  <div className="cr-doctor-info">
                    <span className="cr-avatar">👨‍⚕️</span>
                    <div>
                      <span className="cr-name">{r.doctorName}</span>
                      <span className="cr-title-badge">{r.title}</span>
                    </div>
                  </div>
                  <span className="cr-status" style={{ color: STATUS_COLOR[r.status] || '#888' }}>
                    {r.status}
                  </span>
                </div>
                <div className="cr-meta">
                  <span>{r.department}</span><span>·</span><span>{r.type}</span><span>·</span><span>{r.submittedAt}</span>
                </div>
                <p className="cr-desc">{r.description.slice(0, 60)}{r.description.length > 60 ? '...' : ''}</p>
                <div className="cr-footer">
                  <span className="cr-hospital">{r.hospital}</span>
                  <span className="cr-link">查看详情 →</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
