import { useState } from 'react'
import TopBar from '../components/TopBar'
import Card from '../components/Card'
import PrimaryButton from '../components/PrimaryButton'
import { USER_PROFILE, addAppointment } from '../data/mockData'
import './AppointmentConfirmPage.css'

export default function AppointmentConfirmPage({ onBack, onSuccess, doctor, slot, apptType }) {
  const [reason, setReason] = useState('')
  const user = USER_PROFILE
  const doc = doctor || {}
  const fee = apptType === '专家门诊' ? 50 : apptType === '复诊挂号' ? 20 : 30

  const handleConfirm = () => {
    const apt = addAppointment({
      doctorName: doc.name || '医生', doctorTitle: doc.title || '', hospital: doc.hospital || '', department: doc.department || '全科',
      patientName: user.name, patientGender: user.gender, patientAge: user.age, patientPhone: user.phone,
      appointmentType: apptType, appointmentTime: `${slot.fullDate} ${slot.time}`, fee, reason,
    })
    onSuccess && onSuccess(apt)
  }

  return (
    <div className="acf-container">
      <TopBar title="确认挂号信息" onBack={onBack} />
      <main className="acf-content">
        <Card>
          <h3 className="acf-section-title">👨‍⚕️ 医生信息</h3>
          <p className="acf-name">{doc.name} <span className="acf-title-badge">{doc.title}</span></p>
          <p className="acf-meta">{doc.hospital} · {doc.department}</p>
        </Card>

        <Card>
          <h3 className="acf-section-title">📅 就诊信息</h3>
          <div className="acf-info-row"><span className="acf-label">就诊时间</span><span className="acf-value">{slot.fullDate} {slot.time}</span></div>
          <div className="acf-info-row"><span className="acf-label">挂号类型</span><span className="acf-value">{apptType}</span></div>
        </Card>

        <Card>
          <h3 className="acf-section-title">👤 就诊人</h3>
          <div className="acf-info-row"><span className="acf-label">姓名</span><span className="acf-value">{user.name}</span></div>
          <div className="acf-info-row"><span className="acf-label">性别</span><span className="acf-value">{user.gender}</span></div>
          <div className="acf-info-row"><span className="acf-label">年龄</span><span className="acf-value">{user.age}岁</span></div>
          <div className="acf-info-row"><span className="acf-label">手机号</span><span className="acf-value">{user.phone}</span></div>
        </Card>

        <Card>
          <h3 className="acf-section-title">📝 病情补充（选填）</h3>
          <textarea className="acf-textarea" placeholder="可简单描述本次就诊原因" value={reason} onChange={e=>setReason(e.target.value)} rows={3} />
        </Card>

        <Card>
          <h3 className="acf-section-title">💰 费用</h3>
          <div className="acf-info-row"><span className="acf-label">挂号费</span><span className="acf-value">¥{fee}</span></div>
          <div className="acf-info-row"><span className="acf-label">平台服务费</span><span className="acf-value">¥0</span></div>
          <div className="acf-info-row acf-info-row--total"><span className="acf-label">合计</span><span className="acf-value acf-value--price">¥{fee}</span></div>
        </Card>

        <Card className="acf-notice-card">
          <h3 className="acf-section-title">📋 挂号须知</h3>
          <ul className="acf-notice-list">
            <li>请携带身份证或医保卡</li>
            <li>到院后按医院指引取号</li>
            <li>如无法按时就诊，请及时取消预约</li>
          </ul>
        </Card>
      </main>

      <div className="acf-bottom">
        <PrimaryButton onClick={handleConfirm}>✅ 确认预约</PrimaryButton>
      </div>
    </div>
  )
}
