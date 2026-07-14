import { useState } from 'react'
import TopBar from '../components/TopBar'
import Card from '../components/Card'
import PrimaryButton from '../components/PrimaryButton'
import { SAFETY_DISCLAIMER } from '../data/aiPrompt'
import './BookingPage.css'

export default function BookingPage({ onBack, doctor, bookingType, department }) {
  const isOnline = bookingType === 'online'
  const title = isOnline ? '在线问诊' : '预约挂号'
  const doc = doctor || {}
  const [description, setDescription] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    if (!description.trim() && isOnline) return
    setSubmitted(true)
  }

  // 提交成功页
  if (submitted) {
    return (
      <div className="booking-container">
        <TopBar title={title} onBack={onBack} />
        <main className="booking-content">
          <div className="success-card">
            <div className="success-icon">✅</div>
            <h2 className="success-title">
              {isOnline ? '问诊已提交' : '预约成功'}
            </h2>
            <p className="success-desc">
              {isOnline
                ? '医生会尽快回复你的问诊，请留意通知'
                : '请按时前往医院就诊，携带相关证件和报告'}
            </p>
            <div className="success-info">
              <div className="success-row">
                <span>医生</span><strong>{doc.name}</strong>
              </div>
              <div className="success-row">
                <span>科室</span><strong>{doc.department || department}</strong>
              </div>
              <div className="success-row">
                <span>{isOnline ? '问诊方式' : '就诊方式'}</span>
                <strong>{isOnline ? '图文问诊' : '线下门诊'}</strong>
              </div>
            </div>
            <div className="success-actions">
              <button className="success-btn success-btn--primary" onClick={onBack}>
                返回医生列表
              </button>
              <button className="success-btn success-btn--outline" onClick={() => setSubmitted(false)}>
                查看详情
              </button>
            </div>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="booking-container">
      <TopBar title={title} onBack={onBack} />

      <main className="booking-content">
        {/* 医生信息卡片 */}
        <Card className="booking-doctor-card">
          <div className="booking-doctor-header">
            <div className="booking-avatar">{doc.avatar || '👨‍⚕️'}</div>
            <div className="booking-doctor-info">
              <div className="booking-name-row">
                <span className="booking-name">{doc.name || '医生'}</span>
                <span className="booking-title-badge">{doc.title || ''}</span>
              </div>
              <p className="booking-hospital">{doc.hospital || ''}</p>
              <p className="booking-dept">科室：{doc.department || department || '全科'}</p>
            </div>
          </div>
        </Card>

        {/* 问诊/预约信息 */}
        <Card>
          <h3 className="booking-section-title">{isOnline ? '💬 问诊信息' : '📅 预约信息'}</h3>
          {isOnline ? (
            <div className="booking-info-table">
              <div className="booking-info-row"><span className="booking-info-label">问诊类型</span><span className="booking-info-value">图文问诊</span></div>
              <div className="booking-info-row"><span className="booking-info-label">预计回复</span><span className="booking-info-value">30 分钟内</span></div>
              <div className="booking-info-row"><span className="booking-info-label">问诊费用</span><span className="booking-info-value booking-info-value--highlight">¥{doc.price || 39}</span></div>
            </div>
          ) : (
            <div className="booking-info-table">
              <div className="booking-info-row"><span className="booking-info-label">就诊方式</span><span className="booking-info-value">线下门诊</span></div>
              <div className="booking-info-row"><span className="booking-info-label">可预约时间</span><span className="booking-info-value">明天 09:30</span></div>
              <div className="booking-info-row"><span className="booking-info-label">挂号费用</span><span className="booking-info-value booking-info-value--highlight">¥20</span></div>
            </div>
          )}
        </Card>

        {/* 病情描述（仅在线问诊） */}
        {isOnline && (
          <Card>
            <h3 className="booking-section-title">📝 病情描述</h3>
            <textarea
              className="booking-textarea"
              placeholder="请描述你的症状，包括：什么时候开始的、持续多久了、有什么伴随症状、是否用过药等..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={5}
            />
            <div className="booking-upload-hint">
              <span className="upload-placeholder">📎 上传图片（化验单、患处照片等）</span>
              <span className="upload-note">功能即将上线</span>
            </div>
          </Card>
        )}

        {/* 问诊须知 */}
        <Card className="booking-notice-card">
          <h3 className="booking-section-title">📋 {isOnline ? '问诊须知' : '就诊提醒'}</h3>
          {isOnline ? (
            <ul className="notice-list">
              <li>医生回复为专业建议，不能替代线下就诊</li>
              <li>紧急情况请立即前往医院急诊</li>
              <li>医生将在 30 分钟内回复</li>
            </ul>
          ) : (
            <ul className="notice-list">
              <li>请携带身份证、医保卡</li>
              <li>如有检查报告请一并携带</li>
              <li>建议提前 15 分钟到达医院</li>
            </ul>
          )}
        </Card>

        <p className="booking-disclaimer">⚕️ {SAFETY_DISCLAIMER}</p>
      </main>

      {/* 底部提交按钮 */}
      <div className="booking-bottom-bar">
        <PrimaryButton onClick={handleSubmit}>
          {isOnline ? '✅ 提交问诊' : '✅ 确认预约'}
        </PrimaryButton>
      </div>
    </div>
  )
}
