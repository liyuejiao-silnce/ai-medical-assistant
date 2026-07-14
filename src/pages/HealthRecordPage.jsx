import TopBar from '../components/TopBar'
import Card from '../components/Card'
import { USER_PROFILE, loadSummaries, loadRecords, loadReports } from '../data/mockData'
import { SAFETY_DISCLAIMER } from '../data/aiPrompt'
import './HealthRecordPage.css'

export default function HealthRecordPage({ onBack, onNavigate, onShowDoctors, onBooking }) {
  const user = USER_PROFILE
  const summaries = loadSummaries()
  const records = loadRecords()

  const statusLabel = { '待回复': '🟡', '已回复': '🔵', '已完成': '🟢' }

  return (
    <div className="hr-container">
      <TopBar title="健康档案" onBack={onBack} />

      <main className="hr-content">
        {/* 用户基础信息 */}
        <Card>
          <h3 className="hr-section-title">👤 基础信息</h3>
          <div className="hr-info-grid">
            <div className="hr-info-item"><span className="hr-info-label">姓名</span><span className="hr-info-value">{user.name}</span></div>
            <div className="hr-info-item"><span className="hr-info-label">年龄</span><span className="hr-info-value">{user.age} 岁</span></div>
            <div className="hr-info-item"><span className="hr-info-label">性别</span><span className="hr-info-value">{user.gender}</span></div>
            <div className="hr-info-item"><span className="hr-info-label">手机号</span><span className="hr-info-value">{user.phone}</span></div>
          </div>
        </Card>

        {/* 健康信息 */}
        <Card>
          <h3 className="hr-section-title">💚 健康信息</h3>
          <div className="hr-info-grid">
            <div className="hr-info-item"><span className="hr-info-label">过敏史</span><span className="hr-info-value hr-info-value--empty">{user.allergyHistory}</span></div>
            <div className="hr-info-item"><span className="hr-info-label">既往病史</span><span className="hr-info-value hr-info-value--empty">{user.medicalHistory}</span></div>
            <div className="hr-info-item"><span className="hr-info-label">慢病情况</span><span className="hr-info-value hr-info-value--empty">{user.chronicConditions}</span></div>
            <div className="hr-info-item"><span className="hr-info-label">常用药物</span><span className="hr-info-value hr-info-value--empty">{user.medications}</span></div>
          </div>
        </Card>

        {/* 快捷入口 */}
        <div className="hr-quick-actions">
          <button className="hr-quick-btn" onClick={() => onNavigate && onNavigate('report')}>
            <span>📄</span> 检查报告
          </button>
          <button className="hr-quick-btn" onClick={() => onNavigate && onNavigate('records')}>
            <span>📋</span> 问诊记录
          </button>
          <button className="hr-quick-btn" onClick={() => onNavigate && onNavigate('my-appointments')}>
            <span>📅</span> 我的预约
          </button>
          <button className="hr-quick-btn">
            <span>💊</span> 用药记录
          </button>
        </div>

        {/* 检查报告记录 */}
        <Card>
          <h3 className="hr-section-title">📄 检查报告记录</h3>
          {(() => {
            const reports = loadReports()
            return reports.length === 0 ? (
              <p className="hr-empty">暂无报告记录，上传检查报告后可在此查看</p>
            ) : (
              <div className="hr-summary-list">
                {reports.map((rpt) => (
                  <div key={rpt.id} className="hr-summary-item">
                    <div className="hr-summary-main">
                      <span className="hr-summary-complaint">{rpt.reportType || '检查报告'}</span>
                      <span className="hr-summary-dept">{(rpt.departments || [])[0] || '全科'}</span>
                    </div>
                    <div className="hr-summary-meta">
                      <span className="hr-summary-date">{rpt.createdAt}</span>
                    </div>
                    <p className="hr-record-desc">{rpt.summary?.slice(0, 60) || ''}</p>
                  </div>
                ))}
              </div>
            )
          })()}
        </Card>

        {/* AI 问诊摘要 */}
        <Card>
          <h3 className="hr-section-title">🤖 AI 问诊摘要</h3>
          {summaries.length === 0 ? (
            <p className="hr-empty">暂无问诊摘要，完成AI症状咨询后自动生成</p>
          ) : (
            <div className="hr-summary-list">
              {summaries.map((s) => (
                <div key={s.id} className="hr-summary-item" onClick={() => onNavigate && onNavigate('summary-detail', s.id)}>
                  <div className="hr-summary-main">
                    <span className="hr-summary-complaint">{s.chiefComplaint}</span>
                    <span className="hr-summary-dept">{s.department}</span>
                  </div>
                  <div className="hr-summary-meta">
                    <span className="hr-summary-date">{s.createdAt}</span>
                    <span className="hr-summary-link">查看详情 →</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* 历史问诊记录 */}
        <Card>
          <h3 className="hr-section-title">📋 最近问诊</h3>
          {records.length === 0 ? (
            <p className="hr-empty">暂无问诊记录</p>
          ) : (
            <div className="hr-record-list">
              {records.slice(0, 4).map((r) => (
                <div key={r.id} className="hr-record-item" onClick={() => onNavigate && onNavigate('record-detail', r.id)}>
                  <div className="hr-record-header">
                    <span className="hr-record-doctor">{r.doctorName}</span>
                    <span className="hr-record-status">{statusLabel[r.status] || ''} {r.status}</span>
                  </div>
                  <div className="hr-record-meta">
                    <span>{r.department}</span>
                    <span>·</span>
                    <span>{r.type}</span>
                    <span>·</span>
                    <span>{r.submittedAt}</span>
                  </div>
                  <p className="hr-record-desc">{r.description.slice(0, 50)}...</p>
                </div>
              ))}
            </div>
          )}
          {records.length > 4 && (
            <button className="hr-view-all" onClick={() => onNavigate && onNavigate('records')}>
              查看全部 {records.length} 条问诊记录 →
            </button>
          )}
        </Card>

        <p className="hr-disclaimer">⚕️ {SAFETY_DISCLAIMER}</p>
      </main>
    </div>
  )
}
