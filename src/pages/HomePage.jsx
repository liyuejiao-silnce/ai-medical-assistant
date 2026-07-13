import { useToast } from '../components/Toast'
import { SAFETY_DISCLAIMER } from '../data/aiPrompt'
import './HomePage.css'

export default function HomePage({ onNavigate }) {
  const { showToast } = useToast()

  return (
    <div className="app-container">
      <header className="header">
        <div className="header-top">
          <span className="location">📍 上海市</span>
          <span className="weather">🌤 28°C</span>
        </div>
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input type="text" className="search-input" placeholder="搜索症状、科室、药品…" />
        </div>
      </header>

      <main className="main-content">
        <div className="ai-card">
          <div className="ai-card-left">
            <h2 className="ai-title">AI 健康助手</h2>
            <p className="ai-subtitle">智能问诊 · 7×24 小时在线</p>
            <button className="ai-btn" onClick={() => onNavigate('chat')}>立即咨询</button>
          </div>
          <div className="ai-card-right">
            <div className="ai-icon">🤖</div>
          </div>
        </div>

        <div className="shortcut-grid">
          <div className="shortcut-item" onClick={() => onNavigate('chat', '症状咨询')}>
            <div className="shortcut-icon">🩺</div>
            <span className="shortcut-label">症状咨询</span>
          </div>
          <div className="shortcut-item" onClick={() => onNavigate('chat', '帮我选科室')}>
            <div className="shortcut-icon">🏥</div>
            <span className="shortcut-label">帮我选科室</span>
          </div>
          <div className="shortcut-item" onClick={() => onNavigate('report')}>
            <div className="shortcut-icon">📄</div>
            <span className="shortcut-label">报告解读</span>
          </div>
          <div className="shortcut-item" onClick={() => showToast('请先完成症状咨询后生成问诊摘要')}>
            <div className="shortcut-icon">📋</div>
            <span className="shortcut-label">问诊摘要</span>
          </div>
        </div>

        <div className="section">
          <h3 className="section-title">常用服务</h3>
          <div className="service-grid">
            <div className="service-item"><span className="service-icon">📅</span><span className="service-label">预约挂号</span></div>
            <div className="service-item"><span className="service-icon">📊</span><span className="service-label">报告查询</span></div>
            <div className="service-item"><span className="service-icon">💊</span><span className="service-label">健康商城</span></div>
            <div className="service-item"><span className="service-icon">🚑</span><span className="service-label">急诊导航</span></div>
          </div>
        </div>

        <div className="section">
          <h3 className="section-title">健康小贴士</h3>
          <div className="tips-card">
            <div className="tip-item">
              <span className="tip-dot">🟢</span>
              <div className="tip-content">
                <p className="tip-title">每日饮水量建议</p>
                <p className="tip-desc">成年人每天建议饮用 1500-2000ml 水，分多次少量饮用效果更佳。</p>
              </div>
            </div>
            <div className="tip-item">
              <span className="tip-dot">🟢</span>
              <div className="tip-content">
                <p className="tip-title">夏季防暑小妙招</p>
                <p className="tip-desc">避免高温时段外出，适当饮用绿豆汤、淡盐水补充电解质。</p>
              </div>
            </div>
            <div className="tip-item">
              <span className="tip-dot">🟢</span>
              <div className="tip-content">
                <p className="tip-title">久坐提醒</p>
                <p className="tip-desc">每坐 45 分钟起身活动 5 分钟，保护颈椎和腰椎健康。</p>
              </div>
            </div>
          </div>
        </div>

        <p className="disclaimer">⚕️ {SAFETY_DISCLAIMER}</p>
      </main>

      <nav className="bottom-nav">
        <div className="nav-item active"><span className="nav-icon">🏠</span><span className="nav-label">首页</span></div>
        <div className="nav-item" onClick={() => onNavigate('chat')}><span className="nav-icon">💬</span><span className="nav-label">问诊</span></div>
        <div className="nav-item"><span className="nav-icon">🔔</span><span className="nav-label">消息</span></div>
        <div className="nav-item"><span className="nav-icon">👤</span><span className="nav-label">我的</span></div>
      </nav>
    </div>
  )
}
