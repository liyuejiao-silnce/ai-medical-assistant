import Card from '../components/Card'
import PrimaryButton from '../components/PrimaryButton'
import SecondaryButton from '../components/SecondaryButton'
import './AppointmentSuccessPage.css'

export default function AppointmentSuccessPage({ onBack, onViewDetail, onGoHome, onViewRoute, onSetReminder, appointment }) {
  const apt = appointment || {}
  return (
    <div className="as-container">
      <main className="as-content">
        <div className="as-success-card">
          <span className="as-icon">✅</span>
          <h2 className="as-title">预约成功</h2>
          <p className="as-no">预约编号：{apt.appointmentNo || ''}</p>
        </div>

        <Card>
          <div className="as-info-row"><span className="as-label">医生</span><span className="as-value">{apt.doctorName} · {apt.doctorTitle}</span></div>
          <div className="as-info-row"><span className="as-label">医院</span><span className="as-value">{apt.hospital}</span></div>
          <div className="as-info-row"><span className="as-label">科室</span><span className="as-value">{apt.department}</span></div>
          <div className="as-info-row"><span className="as-label">时间</span><span className="as-value">{apt.appointmentTime}</span></div>
          <div className="as-info-row"><span className="as-label">就诊人</span><span className="as-value">{apt.patientName}</span></div>
          <div className="as-info-row"><span className="as-label">类型</span><span className="as-value">{apt.appointmentType}</span></div>
        </Card>

        <Card className="as-remind-card">
          <p>📌 请按预约时间提前 15 分钟到院取号</p>
        </Card>
      </main>

      <div className="as-bottom">
        <PrimaryButton onClick={() => onViewDetail && onViewDetail(apt)}>📋 查看预约详情</PrimaryButton>
        <SecondaryButton onClick={() => onViewRoute && onViewRoute({ name: apt.hospital, department: apt.department }, apt)}>🗺️ 查看路线</SecondaryButton>
        <SecondaryButton onClick={() => onSetReminder && onSetReminder({ name: apt.hospital, department: apt.department }, apt)}>🔔 设置提醒</SecondaryButton>
        <SecondaryButton variant="outline" onClick={onGoHome}>🏠 返回首页</SecondaryButton>
      </div>
    </div>
  )
}
