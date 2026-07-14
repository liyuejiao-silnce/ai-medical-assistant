import TopBar from '../components/TopBar'
import Card from '../components/Card'
import PrimaryButton from '../components/PrimaryButton'
import SecondaryButton from '../components/SecondaryButton'
import { useToast } from '../components/Toast'
import './HospitalDetailPage.css'

export default function HospitalDetailPage({ onBack, onFindDoctors, onAppointment, onViewRoute, hospital }) {
  const { showToast } = useToast()
  const h = hospital || {}

  return (
    <div className="hd-container">
      <TopBar title="医院详情" onBack={onBack} />
      <main className="hd-content">
        <Card className="hd-main-card">
          <div className="hd-header">
            <span className="hd-icon">🏥</span>
            <div className="hd-info">
              <span className="hd-name">{h.name}</span>
              <div className="hd-badges">
                <span className="hd-level">{h.level}</span>
                <span className="hd-type">{h.type}</span>
              </div>
            </div>
          </div>
          <p className="hd-meta">⭐ {h.rating} · {h.distance} · {h.city}</p>
          <p className="hd-addr">📍 {h.address}</p>
        </Card>

        <Card>
          <h3 className="hd-section-title">📋 医院简介</h3>
          <p className="hd-desc">{h.description || '暂无简介'}</p>
        </Card>

        <Card>
          <h3 className="hd-section-title">🩺 特色科室</h3>
          <div className="hd-depts">
            {(h.departments || []).map(d => <span key={d} className="hd-dept">{d}</span>)}
          </div>
        </Card>

        {(h.tags || []).length > 0 && (
          <Card>
            <h3 className="hd-section-title">🏷️ 标签</h3>
            <div className="hd-depts">
              {h.tags.map(t => <span key={t} className="hd-tag">{t}</span>)}
            </div>
          </Card>
        )}

        <Card className="hd-notice-card">
          <h3 className="hd-section-title">📌 就诊须知</h3>
          <ul className="hd-notice-list">
            <li>请携带身份证和医保卡</li>
            <li>提前15分钟到院取号</li>
            <li>如有检查报告请一并携带</li>
            {h.phone && <li>咨询电话：{h.phone}</li>}
          </ul>
        </Card>
      </main>

      <div className="hd-bottom">
        <SecondaryButton onClick={() => onFindDoctors && onFindDoctors(h)}>
          👨‍⚕️ 查看医生
        </SecondaryButton>
        <SecondaryButton onClick={() => onViewRoute && onViewRoute(h)}>
          🗺️ 查看路线
        </SecondaryButton>
        <PrimaryButton onClick={() => onAppointment && onAppointment(h)}>
          📅 预约挂号
        </PrimaryButton>
      </div>
    </div>
  )
}
