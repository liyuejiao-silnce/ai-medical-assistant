import TopBar from '../components/TopBar'
import Card from '../components/Card'
import PrimaryButton from '../components/PrimaryButton'
import { SAFETY_DISCLAIMER } from '../data/aiPrompt'
import './ProjectIntroPage.css'

const FEATURES = [
  { icon:'🤖', title:'AI健康助手', desc:'通过自然语言对话帮助用户描述症状、识别风险、推荐科室。' },
  { icon:'🏥', title:'智能科室推荐', desc:'根据症状推荐优先科室和可选科室，一键跳转医生列表。' },
  { icon:'📋', title:'问诊摘要生成', desc:'将用户零散描述整理成医生可读的结构化摘要。' },
  { icon:'📄', title:'报告解读', desc:'拍照上传检查报告，AI 用通俗语言解释异常指标。' },
  { icon:'👨‍⚕️', title:'找医生与预约', desc:'支持按城市、医院、科室筛选医生，完成预约全流程。' },
  { icon:'📁', title:'健康档案闭环', desc:'自动保存问诊记录、报告记录、预约记录和 AI 摘要。' },
]

const PATHS = [
  { title:'路径一：AI 问诊导诊', icon:'🤖', steps:['首页 → AI健康助手','输入"咳嗽胸闷两天"','查看 AI 追问和科室建议','点击找呼吸内科医生','进入医生列表'], action:'开始体验', target:'chat' },
  { title:'路径二：报告解读', icon:'📄', steps:['首页 → 报告解读','模拟上传血常规报告','查看异常指标解释','保存到健康档案','跳转找相关科室医生'], action:'开始体验', target:'report' },
  { title:'路径三：预约挂号', icon:'📅', steps:['首页 → 找医生','查看医生详情','点击预约挂号','选择就诊时间','确认预约并查看记录'], action:'开始体验', target:'doctors' },
  { title:'路径四：健康档案', icon:'📁', steps:['首页 → 我的','查看 AI 问诊摘要','查看问诊记录','查看报告记录','查看预约记录'], action:'查看档案', target:'profile' },
]

const PAIN_POINTS = [
  { icon:'❓', title:'不知道挂什么科', desc:'症状模糊时难以判断该去哪个科室' },
  { icon:'🗣️', title:'不会描述病情', desc:'面对医生时说不清楚症状和持续时间' },
  { icon:'📊', title:'看不懂检查报告', desc:'拿到化验单不知道异常指标代表什么' },
  { icon:'📑', title:'医疗记录分散', desc:'不同医院的问诊和报告难以统一管理' },
]

const TECH_STACK = [
  { label:'前端', value:'React 19 + Vite 8' },
  { label:'部署', value:'Vercel (Serverless)' },
  { label:'AI 接口', value:'智谱 GLM-4-Flash + GLM-4V' },
  { label:'数据存储', value:'localStorage (Mock)' },
  { label:'定位', value:'城市选择 / 浏览器定位' },
  { label:'版本', value:'MVP Demo v1.0.0' },
]

export default function ProjectIntroPage({ onBack, onNavigate }) {
  return (
    <div className="pi-container">
      <TopBar title="项目说明" onBack={onBack} />
      <main className="pi-content">
        {/* 封面 */}
        <Card className="pi-hero-card">
          <h1 className="pi-hero-title">🏥 AI医疗助手 App</h1>
          <p className="pi-hero-sub">面向普通用户的智能就医辅助产品</p>
          <div className="pi-hero-tags">
            {['AI问诊','智能导诊','报告解读','预约挂号','健康档案'].map(t=>(
              <span key={t} className="pi-tag">{t}</span>
            ))}
          </div>
        </Card>

        {/* 项目背景 */}
        <Card>
          <h3 className="pi-section-title">📖 项目背景</h3>
          <p className="pi-text">用户在身体不适时，常常不知道该挂什么科、如何描述症状，也看不懂检查报告。传统医疗 App 提供挂号和问诊入口，但缺少就医前的智能引导。</p>
          <p className="pi-text" style={{marginTop:8}}>因此本项目通过 AI 健康助手帮助用户整理症状、推荐科室、生成问诊摘要，并连接找医生、在线问诊、预约挂号和健康档案管理。</p>
        </Card>

        {/* 用户痛点 */}
        <Card>
          <h3 className="pi-section-title">🎯 核心用户痛点</h3>
          <div className="pi-pain-grid">
            {PAIN_POINTS.map(p=>(
              <div key={p.title} className="pi-pain-item">
                <span className="pi-pain-icon">{p.icon}</span>
                <span className="pi-pain-title">{p.title}</span>
                <span className="pi-pain-desc">{p.desc}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* 功能亮点 */}
        <Card>
          <h3 className="pi-section-title">✨ 功能亮点</h3>
          <div className="pi-feature-list">
            {FEATURES.map(f=>(
              <div key={f.title} className="pi-feature-item">
                <span className="pi-feature-icon">{f.icon}</span>
                <div>
                  <span className="pi-feature-title">{f.title}</span>
                  <p className="pi-feature-desc">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* 推荐体验路径 */}
        <Card>
          <h3 className="pi-section-title">🗺️ 推荐体验路径</h3>
          <div className="pi-path-list">
            {PATHS.map((p,i)=>(
              <div key={i} className="pi-path-item">
                <div className="pi-path-header">
                  <span>{p.icon}</span>
                  <span className="pi-path-title">{p.title}</span>
                </div>
                <div className="pi-path-steps">
                  {p.steps.map((s,j)=>(
                    <div key={j} className="pi-step">
                      <span className="pi-step-num">{j+1}</span>
                      <span className="pi-step-text">{s}</span>
                    </div>
                  ))}
                </div>
                <button className="pi-path-btn" onClick={()=>onNavigate&&onNavigate(p.target)}>
                  {p.action} →
                </button>
              </div>
            ))}
          </div>
        </Card>

        {/* 技术实现 */}
        <Card>
          <h3 className="pi-section-title">🔧 技术实现</h3>
          {TECH_STACK.map(t=>(
            <div key={t.label} className="pi-tech-row">
              <span className="pi-tech-label">{t.label}</span>
              <span className="pi-tech-value">{t.value}</span>
            </div>
          ))}
        </Card>

        {/* 安全边界 */}
        <Card className="pi-safety-card">
          <h3 className="pi-section-title pi-safety-title">⚠️ 安全边界</h3>
          <ul className="pi-safety-list">
            <li>{SAFETY_DISCLAIMER}</li>
            <li>不提供处方建议</li>
            <li>不直接判断疾病</li>
            <li>高风险症状优先提示线下就医</li>
            <li>报告解读需要结合医生判断</li>
          </ul>
        </Card>

        <PrimaryButton onClick={() => onNavigate && onNavigate('home')}>
          🏠 返回首页
        </PrimaryButton>

        <p className="pi-disclaimer">⚕️ {SAFETY_DISCLAIMER}</p>
      </main>
    </div>
  )
}
