import TopBar from '../components/TopBar'
import Card from '../components/Card'
import PrimaryButton from '../components/PrimaryButton'
import SecondaryButton from '../components/SecondaryButton'
import { useToast } from '../components/Toast'
import { loadRecords, saveRecords } from '../data/mockData'
import './ConsultationRecordDetailPage.css'

const STATUS_COLOR = { '待回复': '#F0A860', '已回复': '#4A90D9', '已完成': '#52C41A' }

export default function ConsultationRecordDetailPage({ onBack, onBooking, recordId }) {
  const { showToast } = useToast()
  const records = loadRecords()
  const r = records.find((x) => x.id === recordId) || records[0] || {}

  const handleSaveToProfile = () => {
    showToast('已保存到健康档案')
  }

  return (
    <div className="crd-container">
      <TopBar title="问诊详情" onBack={onBack} />

      <main className="crd-content">
        {/* 医生信息 */}
        <Card>
          <div className="crd-doctor-row">
            <span className="crd-avatar">👨‍⚕️</span>
            <div className="crd-doctor-info">
              <div className="crd-name-row">
                <span className="crd-name">{r.doctorName}</span>
                <span className="crd-title-badge">{r.title}</span>
              </div>
              <p className="crd-hospital">{r.hospital} · {r.department}</p>
            </div>
          </div>
        </Card>

        {/* 问诊信息 */}
        <Card>
          <div className="crd-info-row">
            <span className="crd-info-label">问诊类型</span>
            <span className="crd-info-value">{r.type}</span>
          </div>
          <div className="crd-info-row">
            <span className="crd-info-label">问诊状态</span>
            <span className="crd-info-value" style={{ color: STATUS_COLOR[r.status] || '#888', fontWeight: 600 }}>
              {r.status}
            </span>
          </div>
          <div className="crd-info-row">
            <span className="crd-info-label">提交时间</span>
            <span className="crd-info-value">{r.submittedAt}</span>
          </div>
        </Card>

        {/* 病情描述 */}
        <Card>
          <h3 className="crd-section-title">📝 病情描述</h3>
          <p className="crd-desc">{r.description}</p>
          <div className="crd-upload-placeholder">📎 上传图片（暂无图片）</div>
        </Card>

        {/* 医生回复 */}
        {r.doctorReply && (
          <Card className="crd-reply-card">
            <h3 className="crd-section-title">💬 医生回复</h3>
            <p className="crd-reply">{r.doctorReply}</p>
          </Card>
        )}

        {/* 问诊时间线 */}
        {r.timeline && r.timeline.length > 0 && (
          <Card>
            <h3 className="crd-section-title">📅 问诊时间线</h3>
            <div className="crd-timeline">
              {r.timeline.map((t, i) => (
                <div key={i} className="crd-timeline-item">
                  <div className="crd-timeline-dot" />
                  {i < r.timeline.length - 1 && <div className="crd-timeline-line" />}
                  <div className="crd-timeline-content">
                    <span className="crd-timeline-text">{t.text}</span>
                    <span className="crd-timeline-time">{t.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}
      </main>

      <div className="crd-bottom">
        <SecondaryButton onClick={() => onBooking && onBooking({ name: r.doctorName, department: r.department, price: 39 }, 'online')}>
          💬 继续咨询
        </SecondaryButton>
        <PrimaryButton onClick={handleSaveToProfile}>
          💾 保存到健康档案
        </PrimaryButton>
      </div>
    </div>
  )
}
