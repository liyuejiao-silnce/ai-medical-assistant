import { useState } from 'react'
import TopBar from '../components/TopBar'
import Card from '../components/Card'
import PrimaryButton from '../components/PrimaryButton'
import SecondaryButton from '../components/SecondaryButton'
import { useToast } from '../components/Toast'
import { loadAppointments, updateAppointment } from '../data/mockData'
import './AppointmentDetailPage.css'

const STATUS_COLOR = { '待就诊': '#4A90D9', '已完成': '#52C41A', '已取消': '#CCCCCC' }

export default function AppointmentDetailPage({ onBack, onGoHome, onViewRoute, onSetReminder, appointmentId }) {
  const { showToast } = useToast()
  const all = loadAppointments()
  const [apt, setApt] = useState(() => all.find(a => a.id === appointmentId) || all[0] || {})

  const handleCancel = () => {
    updateAppointment(apt.id, { status: '已取消' })
    setApt(prev => ({ ...prev, status: '已取消' }))
    showToast('预约已取消')
  }

  return (
    <div className="ad-container">
      <TopBar title="预约详情" onBack={onBack} />
      <main className="ad-content">
        <Card>
          <div className="ad-status-row">
            <span className="ad-status-badge" style={{ background: STATUS_COLOR[apt.status], color: '#fff' }}>{apt.status}</span>
            <span className="ad-no">{apt.appointmentNo}</span>
          </div>
        </Card>

        <Card>
          <h3 className="ad-section-title">👨‍⚕️ 医生信息</h3>
          <p className="ad-name">{apt.doctorName} <span className="ad-title-badge">{apt.doctorTitle}</span></p>
          <p className="ad-meta">{apt.hospital} · {apt.department}</p>
        </Card>

        <Card>
          <h3 className="ad-section-title">📅 就诊信息</h3>
          <div className="ad-info-row"><span className="ad-label">就诊时间</span><span className="ad-value">{apt.appointmentTime}</span></div>
          <div className="ad-info-row"><span className="ad-label">挂号类型</span><span className="ad-value">{apt.appointmentType}</span></div>
          <div className="ad-info-row"><span className="ad-label">挂号费用</span><span className="ad-value ad-value--price">¥{apt.fee || 30}</span></div>
        </Card>

        <Card>
          <h3 className="ad-section-title">👤 就诊人</h3>
          <div className="ad-info-row"><span className="ad-label">姓名</span><span className="ad-value">{apt.patientName}</span></div>
          <div className="ad-info-row"><span className="ad-label">性别</span><span className="ad-value">{apt.patientGender}</span></div>
          <div className="ad-info-row"><span className="ad-label">年龄</span><span className="ad-value">{apt.patientAge}岁</span></div>
        </Card>

        {apt.reason && (
          <Card>
            <h3 className="ad-section-title">📝 病情补充</h3>
            <p className="ad-reason">{apt.reason}</p>
          </Card>
        )}

        <Card>
          <h3 className="ad-section-title">📅 时间线</h3>
          <div className="ad-timeline">
            {[
              { t: apt.createdAt, text: '预约提交成功' },
              { t: apt.createdAt, text: '医院确认预约' },
              { t: apt.appointmentTime, text: '待到院就诊' },
            ].map((e, i) => (
              <div key={i} className="ad-timeline-item">
                <div className="ad-timeline-dot" />
                {i < 2 && <div className="ad-timeline-line" />}
                <div className="ad-timeline-content">
                  <span className="ad-timeline-text">{e.text}</span>
                  <span className="ad-timeline-time">{e.t}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="ad-notice-card">
          <h3 className="ad-section-title">📋 就诊须知</h3>
          <ul className="ad-notice-list">
            <li>请携带身份证或医保卡</li>
            <li>到院后按医院指引取号</li>
            <li>如无法按时就诊，请及时取消预约</li>
          </ul>
        </Card>
      </main>

      <div className="ad-bottom">
        {apt.status === '待就诊' && (
          <>
            <PrimaryButton onClick={() => onViewRoute && onViewRoute({ name: apt.hospital, address: apt.hospital, department: apt.department }, apt)}>
              🗺️ 查看路线
            </PrimaryButton>
            <PrimaryButton onClick={() => onSetReminder && onSetReminder({ name: apt.hospital, department: apt.department }, apt)}>
              🔔 设置提醒
            </PrimaryButton>
          </>
        )}
        <SecondaryButton onClick={handleCancel}>❌ 取消预约</SecondaryButton>
        <SecondaryButton onClick={() => showToast('医院联系电话：010-12345678')}>📞 联系医院</SecondaryButton>
        <SecondaryButton variant="outline" onClick={onGoHome}>🏠 返回首页</SecondaryButton>
      </div>
    </div>
  )
}
