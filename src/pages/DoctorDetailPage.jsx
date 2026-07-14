import TopBar from '../components/TopBar'
import Card from '../components/Card'
import PrimaryButton from '../components/PrimaryButton'
import SecondaryButton from '../components/SecondaryButton'
import { useToast } from '../components/Toast'
import './DoctorDetailPage.css'

// 模拟患者评价
const MOCK_REVIEWS = [
  { name: '张**', date: '2026-07-10', rating: 5, text: '医生非常耐心，问诊很详细，给出的建议也很专业，推荐！' },
  { name: '李**', date: '2026-07-08', rating: 5, text: '线上问诊很方便，省去了排队时间，医生回复也很快。' },
  { name: '王**', date: '2026-07-05', rating: 4, text: '态度好，解释得清楚，就是等待回复时间稍长一些。' },
]

export default function DoctorDetailPage({ onBack, onBooking, onAppointment, doctor }) {
  const { showToast } = useToast()
  const doc = doctor || {}

  return (
    <div className="detail-container">
      <TopBar title="医生详情" onBack={onBack} />

      <main className="detail-content">
        {/* 医生信息卡片 */}
        <Card className="detail-doctor-card">
          <div className="detail-header">
            <div className="detail-avatar">{doc.avatar || '👨‍⚕️'}</div>
            <div className="detail-info">
              <div className="detail-name-row">
                <span className="detail-name">{doc.name}</span>
                <span className="detail-title-badge">{doc.title}</span>
              </div>
              <p className="detail-hospital">{doc.hospital} · {doc.department}</p>
              <p className="detail-stats">
                ⭐ {doc.rating} · {doc.consultCount?.toLocaleString()} 人咨询 · 好评率 {doc.goodRate}
              </p>
            </div>
          </div>

          {(doc.tags || []).length > 0 && (
            <div className="detail-tags">
              {doc.tags.map((t) => (
                <span key={t} className="detail-tag detail-tag--highlight">{t}</span>
              ))}
            </div>
          )}
        </Card>

        {/* 擅长疾病 */}
        <Card>
          <h3 className="detail-section-title">擅长疾病</h3>
          <div className="detail-tags">
            {(doc.specialties || []).map((s) => (
              <span key={s} className="detail-tag">{s}</span>
            ))}
          </div>
        </Card>

        {/* 医生简介 */}
        {doc.description && (
          <Card>
            <h3 className="detail-section-title">医生简介</h3>
            <p className="detail-desc">{doc.description}</p>
          </Card>
        )}

        {/* 服务方式 */}
        <Card>
          <h3 className="detail-section-title">服务方式</h3>
          <div className="service-list">
            <div className="service-item">
              <span className="service-icon">💬</span>
              <div className="service-info">
                <span className="service-name">图文问诊</span>
                <span className="service-price">¥{doc.price || 39} / 次</span>
              </div>
              <button className="service-btn" onClick={() => onBooking && onBooking(doc, 'online')}>去咨询</button>
            </div>
            <div className="service-item">
              <span className="service-icon">📞</span>
              <div className="service-info">
                <span className="service-name">电话问诊</span>
                <span className="service-price">¥{(doc.price || 39) * 2} / 15分钟</span>
              </div>
              <button className="service-btn" onClick={() => showToast('电话问诊功能即将上线')}>预约</button>
            </div>
            <div className="service-item">
              <span className="service-icon">🏥</span>
              <div className="service-info">
                <span className="service-name">预约挂号</span>
                <span className="service-price">¥20 起</span>
              </div>
              <button className="service-btn" onClick={() => onAppointment && onAppointment(doc)}>预约</button>
            </div>
          </div>
        </Card>

        {/* 患者评价 */}
        <Card>
          <h3 className="detail-section-title">患者评价 ({MOCK_REVIEWS.length})</h3>
          <div className="review-list">
            {MOCK_REVIEWS.map((r, i) => (
              <div key={i} className="review-item">
                <div className="review-header">
                  <span className="review-name">{r.name}</span>
                  <span className="review-stars">{'⭐'.repeat(r.rating)}</span>
                  <span className="review-date">{r.date}</span>
                </div>
                <p className="review-text">{r.text}</p>
              </div>
            ))}
          </div>
        </Card>
      </main>

      {/* 底部按钮 */}
      <div className="detail-bottom">
        <SecondaryButton onClick={() => onBooking && onBooking(doc, 'online')}>
          💬 在线咨询 ¥{doc.price || 39}
        </SecondaryButton>
        <PrimaryButton onClick={() => onAppointment && onAppointment(doc)}>
          📅 预约挂号
        </PrimaryButton>
      </div>
    </div>
  )
}
