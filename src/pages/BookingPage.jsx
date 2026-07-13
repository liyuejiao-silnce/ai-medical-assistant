import TopBar from '../components/TopBar'
import Card from '../components/Card'
import PrimaryButton from '../components/PrimaryButton'
import { useToast } from '../components/Toast'
import { SAFETY_DISCLAIMER } from '../data/aiPrompt'
import './BookingPage.css'

export default function BookingPage({ onBack, doctor, bookingType, department }) {
  const { showToast } = useToast()
  const isOnline = bookingType === 'online'
  const title = isOnline ? '在线问诊确认' : '预约挂号确认'
  const doc = doctor || {}

  const handleConfirm = () => {
    if (isOnline) {
      showToast('已发起在线问诊，医生将尽快回复')
    } else {
      showToast('预约成功，请按时前往医院就诊')
    }
  }

  return (
    <div className="booking-container">
      <TopBar title={title} onBack={onBack} />

      <main className="booking-content">
        {/* 医生信息卡片 */}
        <Card className="booking-doctor-card">
          <div className="booking-doctor-header">
            <div className="booking-avatar">👨‍⚕️</div>
            <div className="booking-doctor-info">
              <div className="booking-name-row">
                <span className="booking-name">{doc.name || '医生'}</span>
                <span className="booking-title-badge">{doc.title || ''}</span>
              </div>
              <p className="booking-hospital">{doc.hospital || ''}</p>
              <p className="booking-dept">科室：{department || '全科'}</p>
            </div>
          </div>
          <div className="booking-tags">
            {(doc.tags || []).map((tag) => (
              <span key={tag} className="booking-tag">{tag}</span>
            ))}
          </div>
        </Card>

        {/* 问诊/预约信息卡片 */}
        <Card>
          <h3 className="booking-section-title">
            {isOnline ? '💬 问诊信息' : '📅 预约信息'}
          </h3>

          {isOnline ? (
            <div className="booking-info-table">
              <div className="booking-info-row">
                <span className="booking-info-label">问诊类型</span>
                <span className="booking-info-value">图文问诊</span>
              </div>
              <div className="booking-info-row">
                <span className="booking-info-label">预计回复</span>
                <span className="booking-info-value">30 分钟内</span>
              </div>
              <div className="booking-info-row">
                <span className="booking-info-label">问诊费用</span>
                <span className="booking-info-value booking-info-value--highlight">¥29</span>
              </div>
              <div className="booking-info-row">
                <span className="booking-info-label">可附带</span>
                <span className="booking-info-value">AI问诊摘要 / 报告解读结果</span>
              </div>
            </div>
          ) : (
            <div className="booking-info-table">
              <div className="booking-info-row">
                <span className="booking-info-label">就诊方式</span>
                <span className="booking-info-value">线下门诊</span>
              </div>
              <div className="booking-info-row">
                <span className="booking-info-label">可预约时间</span>
                <span className="booking-info-value">明天 09:30</span>
              </div>
              <div className="booking-info-row">
                <span className="booking-info-label">挂号费用</span>
                <span className="booking-info-value booking-info-value--highlight">¥20</span>
              </div>
              <div className="booking-info-row">
                <span className="booking-info-label">就诊提醒</span>
                <span className="booking-info-value">请携带身份证、医保卡及相关检查报告</span>
              </div>
            </div>
          )}
        </Card>

        {/* 提示 */}
        <Card className="booking-notice-card">
          <p className="booking-notice">
            💡 确认后将{isOnline ? '创建在线问诊会话' : '生成预约挂号凭证'}，请留意通知。
          </p>
        </Card>

        <p className="booking-disclaimer">⚕️ {SAFETY_DISCLAIMER}</p>
      </main>

      {/* 底部按钮 */}
      <div className="booking-bottom-bar">
        <PrimaryButton onClick={handleConfirm}>
          {isOnline ? '✅ 确认发起问诊' : '✅ 确认预约挂号'}
        </PrimaryButton>
      </div>
    </div>
  )
}
