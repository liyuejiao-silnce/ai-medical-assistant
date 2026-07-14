import { useState } from 'react'
import TopBar from '../components/TopBar'
import Card from '../components/Card'
import PrimaryButton from '../components/PrimaryButton'
import { loadUserProfile, saveUserProfile } from '../data/mockData'
import './EditProfilePage.css'

const FIELDS = [
  { label: '姓名', key: 'name', type: 'text' }, { label: '性别', key: 'gender', type: 'select', options: ['男','女'] },
  { label: '年龄', key: 'age', type: 'number' }, { label: '身高(cm)', key: 'height', type: 'number' },
  { label: '体重(kg)', key: 'weight', type: 'number' },
  { label: '过敏史', key: 'allergyHistory', type: 'text' }, { label: '既往病史', key: 'medicalHistory', type: 'text' },
  { label: '慢病情况', key: 'chronicConditions', type: 'text' },
]

export default function EditProfilePage({ onBack, onSaved }) {
  const [form, setForm] = useState(() => loadUserProfile())

  const handleChange = (key, val) => setForm(prev => ({ ...prev, [key]: val }))
  const handleSave = () => {
    saveUserProfile(form)
    onSaved && onSaved()
  }

  return (
    <div className="ep-container">
      <TopBar title="编辑资料" onBack={onBack} />
      <main className="ep-content">
        <Card>
          {FIELDS.map(f => (
            <div key={f.key} className="ep-row">
              <span className="ep-label">{f.label}</span>
              {f.type === 'select' ? (
                <select className="ep-input" value={form[f.key]||''} onChange={e=>handleChange(f.key,e.target.value)}>
                  {f.options.map(o=><option key={o} value={o}>{o}</option>)}
                </select>
              ) : (
                <input className="ep-input" type={f.type} value={form[f.key]||''} onChange={e=>handleChange(f.key,e.target.value)} placeholder={f.label} />
              )}
            </div>
          ))}
        </Card>
      </main>
      <div className="ep-bottom">
        <PrimaryButton onClick={handleSave}>💾 保存</PrimaryButton>
      </div>
    </div>
  )
}
