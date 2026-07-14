import TopBar from '../components/TopBar'
import Card from '../components/Card'
import PrimaryButton from '../components/PrimaryButton'
import { loadUserProfile } from '../data/mockData'
import './ProfileDetailPage.css'

const FIELDS = [
  { label: '姓名', key: 'name' }, { label: '性别', key: 'gender' }, { label: '年龄', key: 'age' },
  { label: '手机号', key: 'phone' }, { label: '身高', key: 'height', unit: 'cm' },
  { label: '体重', key: 'weight', unit: 'kg' }, { label: '血型', key: 'bloodType' },
  { label: '过敏史', key: 'allergyHistory' }, { label: '既往病史', key: 'medicalHistory' },
  { label: '慢病情况', key: 'chronicConditions' },
]

export default function ProfileDetailPage({ onBack, onEdit }) {
  const user = loadUserProfile()

  return (
    <div className="pdp-container">
      <TopBar title="个人资料" onBack={onBack} />
      <main className="pdp-content">
        <Card>
          <div className="pdp-avatar-row">
            <span className="pdp-avatar">👩</span>
            <div>
              <p className="pdp-name">{user.name}</p>
              <p className="pdp-id">ID: U20260001</p>
            </div>
          </div>
        </Card>
        <Card>
          {FIELDS.map(f => (
            <div key={f.key} className="pdp-row">
              <span className="pdp-label">{f.label}</span>
              <span className={`pdp-value ${String(user[f.key])==='暂未填写'||String(user[f.key])==='暂无'?'pdp-value--empty':''}`}>
                {user[f.key]}{f.unit||''}
              </span>
            </div>
          ))}
        </Card>
      </main>
      <div className="pdp-bottom">
        <PrimaryButton onClick={onEdit}>✏️ 编辑资料</PrimaryButton>
      </div>
    </div>
  )
}
