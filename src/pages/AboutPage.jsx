import TopBar from '../components/TopBar'
import Card from '../components/Card'
import PrimaryButton from '../components/PrimaryButton'
import { SAFETY_DISCLAIMER } from '../data/aiPrompt'
import './AboutPage.css'

export default function AboutPage({ onBack, onNavigate }) {
  return (
    <div className="ab-container">
      <TopBar title="关于我们" onBack={onBack} />
      <main className="ab-content">
        <div className="ab-hero">
          <span className="ab-logo">🏥</span>
          <h2 className="ab-name">AI医疗助手</h2>
          <span className="ab-version">v1.0.0</span>
        </div>

        <Card>
          <h3 className="ab-title">产品定位</h3>
          <p className="ab-text">AI医疗助手是一款面向用户的智能就医辅助工具，帮助用户进行症状咨询、科室推荐、报告解读、预约挂号和健康档案管理。</p>
        </Card>

        <Card className="ab-safety-card">
          <h3 className="ab-title">安全声明</h3>
          <p className="ab-text">本产品不替代医生诊断，不提供处方建议，所有健康建议仅供参考。{SAFETY_DISCLAIMER}。</p>
        </Card>

        <Card>
          <h3 className="ab-title">联系我们</h3>
          <p className="ab-text">📧 support@example.com</p>
        </Card>

        <PrimaryButton onClick={() => onNavigate && onNavigate('project-intro')}>
          📖 查看项目介绍
        </PrimaryButton>
      </main>
    </div>
  )
}
