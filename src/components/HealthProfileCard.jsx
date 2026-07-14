import { useState, useEffect } from 'react'
import './HealthProfileCard.css'

const LS_KEY = 'xiaoyi_health_profile'

const DEFAULT_PROFILE = {
  name: '未填写',
  age: '未填写',
  gender: '未填写',
  allergyHistory: '未填写',
  chronicDiseases: '未填写',
  commonSymptoms: '未填写',
  recentConsultations: [],
  history: [],
}

export function loadProfile() {
  try { const d = localStorage.getItem(LS_KEY); return d ? JSON.parse(d) : DEFAULT_PROFILE } catch { return DEFAULT_PROFILE }
}
export function saveProfile(profile) {
  try { localStorage.setItem(LS_KEY, JSON.stringify(profile)) } catch {}
}

/** 从聊天文本中提取健康信息 */
export function extractHealthInfo(text) {
  const updates = {}
  if (/[3-9][0-9]\s*[岁周岁]/.test(text)) {
    const m = text.match(/([1-9][0-9])\s*[岁周岁]/)
    if (m) updates.age = m[1] + '岁'
  }
  if (/过敏/.test(text)) {
    const m = text.match(/过敏[：:]*\s*(\S+)/)
    if (m) updates.allergyHistory = m[1]
  }
  return updates
}

/** 添加咨询记录 */
export function addConsultation(question, reply) {
  const profile = loadProfile()
  profile.recentConsultations = [
    { question, reply: reply.slice(0, 80), time: new Date().toLocaleString('zh-CN') },
    ...profile.recentConsultations,
  ].slice(0, 10)
  profile.history = [...new Set([...profile.history, question])].slice(0, 20)
  saveProfile(profile)
}

const FIELDS = [
  { key: 'name', label: '姓名', icon: '👤' },
  { key: 'age', label: '年龄', icon: '🎂' },
  { key: 'gender', label: '性别', icon: '⚧' },
  { key: 'allergyHistory', label: '过敏史', icon: '⚠️' },
  { key: 'chronicDiseases', label: '慢性疾病', icon: '💊' },
  { key: 'commonSymptoms', label: '常见症状', icon: '🩺' },
]

export default function HealthProfileCard({ onClose }) {
  const [profile, setProfile] = useState(() => loadProfile())
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState(profile)

  useEffect(() => { setForm(profile) }, [profile])

  const handleSave = () => {
    setProfile(form)
    saveProfile(form)
    setEditing(false)
  }

  return (
    <div className="hpc-overlay" onClick={onClose}>
      <div className="hpc-card" onClick={e => e.stopPropagation()}>
        <div className="hpc-header">
          <h3 className="hpc-title">🏥 我的健康档案</h3>
          <button className="hpc-close" onClick={onClose}>✕</button>
        </div>

        <div className="hpc-body">
          {FIELDS.map(f => (
            <div key={f.key} className="hpc-row">
              <span className="hpc-icon">{f.icon}</span>
              <span className="hpc-label">{f.label}</span>
              {editing ? (
                <input className="hpc-input" value={form[f.key] || ''} onChange={e => setForm({...form, [f.key]: e.target.value})} />
              ) : (
                <span className={`hpc-value ${profile[f.key] === '未填写' ? 'hpc-value--empty' : ''}`}>{profile[f.key]}</span>
              )}
            </div>
          ))}
        </div>

        {/* 最近咨询 */}
        {profile.recentConsultations.length > 0 && (
          <div className="hpc-history">
            <h4 className="hpc-history-title">📋 最近咨询记录</h4>
            {profile.recentConsultations.slice(0, 5).map((c, i) => (
              <div key={i} className="hpc-history-item">
                <span className="hpc-history-q">Q: {c.question.slice(0, 30)}</span>
                <span className="hpc-history-time">{c.time}</span>
              </div>
            ))}
          </div>
        )}

        <div className="hpc-footer">
          {editing ? (
            <>
              <button className="hpc-btn hpc-btn--save" onClick={handleSave}>💾 保存</button>
              <button className="hpc-btn hpc-btn--cancel" onClick={() => setEditing(false)}>取消</button>
            </>
          ) : (
            <button className="hpc-btn hpc-btn--edit" onClick={() => setEditing(true)}>✏️ 编辑</button>
          )}
        </div>
      </div>
    </div>
  )
}
