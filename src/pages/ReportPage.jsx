import { useState, useRef } from 'react'
import TopBar from '../components/TopBar'
import SafetyNotice from '../components/SafetyNotice'
import Card from '../components/Card'
import PrimaryButton from '../components/PrimaryButton'
import SecondaryButton from '../components/SecondaryButton'
import { useToast } from '../components/Toast'
import { SAFETY_DISCLAIMER } from '../data/aiPrompt'
import { addReport } from '../data/mockData'
import { apiFetch } from '../api'
import './ReportPage.css'
const MAX_FILE_SIZE = 7 * 1024 * 1024
const MAX_WIDTH = 1200

function compressImage(file, callback) {
  const reader = new FileReader()
  reader.onload = () => {
    const img = new Image()
    img.onload = () => {
      if (img.width <= MAX_WIDTH) {
        const dataUrl = reader.result
        callback(dataUrl, dataUrl.split(',')[1] || dataUrl)
        return
      }
      const ratio = MAX_WIDTH / img.width
      const canvas = document.createElement('canvas')
      canvas.width = MAX_WIDTH
      canvas.height = Math.round(img.height * ratio)
      const ctx = canvas.getContext('2d')
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
      const dataUrl = canvas.toDataURL('image/jpeg', 0.85)
      callback(dataUrl, dataUrl.split(',')[1] || dataUrl)
    }
    img.src = reader.result
  }
  reader.readAsDataURL(file)
}

export default function ReportPage({ onBack, onShowDoctors, onBooking }) {
  const { showToast } = useToast()
  const fileInputRef = useRef(null)
  const [image, setImage] = useState(null)
  const [imageBase64, setImageBase64] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [loadingStage, setLoadingStage] = useState('')
  const [result, setResult] = useState(null)
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false)
  const [reportSummary, setReportSummary] = useState(null)

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      showToast('请上传图片文件')
      return
    }
    if (file.size > MAX_FILE_SIZE) {
      showToast('图片过大，请上传小于 7MB 的图片')
      return
    }
    compressImage(file, (dataUrl, base64) => {
      setImage(dataUrl)
      setImageBase64(base64)
    })
  }

  const handleAnalyze = async () => {
    if (isAnalyzing || !imageBase64) return
    setIsAnalyzing(true)
    setResult(null)
    setReportSummary(null)

    try {
      setLoadingStage('正在识别报告...')
      const data = await apiFetch('/api/ocr-report', {
        method: 'POST',
        body: JSON.stringify({ imageBase64 }),
      })

      setLoadingStage('正在生成解读...')
      await new Promise((r) => setTimeout(r, 600))
      setResult(data)
    } catch {
      showToast('报告识别失败，请上传更清晰的图片')
    } finally {
      setIsAnalyzing(false)
      setLoadingStage('')
    }
  }

  const handleGenerateSummary = async () => {
    if (isGeneratingSummary || !result) return
    setIsGeneratingSummary(true)
    try {
      const data = await apiFetch('/api/report-summary', {
        method: 'POST',
        body: JSON.stringify({
          ocrText: result.ocrText || '',
          analysisResult: {
            reportType: result.reportType,
            abnormalItems: result.abnormalItems,
            summary: result.summary,
            recommendedDepartments: result.recommendedDepartments,
            riskWarning: result.riskWarning,
          },
        }),
      })
      setReportSummary(data)
      // 滚动到摘要区域
      setTimeout(() => {
        document.getElementById('report-summary-section')?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    } catch {
      showToast('生成摘要失败，请稍后重试')
    } finally {
      setIsGeneratingSummary(false)
    }
  }

  return (
    <div className="report-container">
      <TopBar title="报告解读" onBack={onBack} />
      <SafetyNotice text="📄 AI解读仅供健康参考，不能替代医生诊断" />

      <main className="report-content">
        {/* 上传区域 */}
        {!image && (
          <div className="upload-zone" onClick={() => fileInputRef.current?.click()}>
            <div className="upload-icon">📤</div>
            <h3 className="upload-title">上传检查报告</h3>
            <p className="upload-desc">支持上传体检报告、化验单、检查单图片</p>
            <p className="upload-hint">请确保图片清晰、文字完整（小于 7MB）</p>
          </div>
        )}

        {/* 图片预览 */}
        {image && (
          <Card>
            <img src={image} alt="报告预览" className="preview-image" />
            <div className="preview-actions">
              <button className="preview-btn" onClick={() => fileInputRef.current?.click()} disabled={isAnalyzing}>
                🔄 重新上传
              </button>
              <button
                className="preview-btn preview-btn--primary"
                onClick={handleAnalyze}
                disabled={isAnalyzing}
              >
                {isAnalyzing ? '⏳ ' + (loadingStage || '解读中...') : '🔍 开始解读'}
              </button>
            </div>
          </Card>
        )}

        <input ref={fileInputRef} type="file" accept="image/*" className="file-input-hidden" onChange={handleFileChange} />

        {/* Loading */}
        {isAnalyzing && (
          <div className="analyzing-hint">
            <span className="analyzing-spinner">⏳</span> {loadingStage || '解读中...'}
          </div>
        )}

        {/* 解读结果 */}
        {result && !isAnalyzing && (
          <div className="result-section">
            <h3 className="result-section-title">📋 解读结果</h3>

            {result.ocrText && (
              <Card>
                <div className="card-label"><span className="card-label-icon">📷</span>识别到的报告内容</div>
                <p className="ocr-text">{result.ocrText}</p>
              </Card>
            )}

            <Card>
              <div className="card-label"><span className="card-label-icon">📄</span>报告类型</div>
              <p className="card-text">{result.reportType}</p>
            </Card>

            {result.abnormalItems && result.abnormalItems.length > 0 && (
              <Card>
                <div className="card-label"><span className="card-label-icon">🔴</span>异常指标</div>
                <div className="abnormal-list">
                  {result.abnormalItems.map((item, i) => (
                    <div key={i} className="abnormal-item">
                      <div className="abnormal-header">
                        <span className="abnormal-name">{item.name}</span>
                        <span className="abnormal-value">{item.value}</span>
                      </div>
                      <p className="abnormal-meaning">{item.meaning}</p>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            <Card>
              <div className="card-label"><span className="card-label-icon">💡</span>整体解读</div>
              <p className="card-text">{result.summary}</p>
            </Card>

            {result.recommendedDepartments && result.recommendedDepartments.length > 0 && (
              <Card>
                <div className="card-label"><span className="card-label-icon">🏥</span>建议咨询科室</div>
                <div className="dept-tags">
                  {result.recommendedDepartments.map((d, i) => (
                    <span key={d} className={`dept-tag ${i === 0 ? 'dept-tag--primary' : ''}`}>{d}</span>
                  ))}
                </div>
              </Card>
            )}

            {result.questionsForDoctor && result.questionsForDoctor.length > 0 && (
              <Card>
                <div className="card-label"><span className="card-label-icon">❓</span>建议向医生确认的问题</div>
                <ol className="question-list">
                  {result.questionsForDoctor.map((q, i) => (
                    <li key={i} className="question-item">{q}</li>
                  ))}
                </ol>
              </Card>
            )}

            <Card className="result-card--risk">
              <div className="card-label"><span className="card-label-icon">⚠️</span>风险提醒</div>
              <p className="card-text">{result.riskWarning}</p>
            </Card>

            {/* 操作按钮 */}
            <div className="result-actions">
              <PrimaryButton onClick={() => {
                const dept = result?.recommendedDepartments?.[0] || '全科'
                onShowDoctors && onShowDoctors(dept)
              }}>
                🔍 找相关科室医生
              </PrimaryButton>
              <div className="action-btn-row">
                <SecondaryButton onClick={() => {
                  const dept = result?.recommendedDepartments?.[0] || '全科'
                  onBooking && onBooking({ name: dept + '医生', department: dept, price: 39, hospital: '推荐医院' }, 'online')
                }}>
                  💬 在线问诊
                </SecondaryButton>
                <SecondaryButton
                  variant="outline"
                  onClick={() => {
                    addReport({
                      reportType: result.reportType,
                      summary: result.summary,
                      departments: result.recommendedDepartments,
                      riskWarning: result.riskWarning,
                    })
                    showToast('已保存到健康档案')
                  }}
                >
                  💾 保存到健康档案
                </SecondaryButton>
              </div>
              <SecondaryButton
                variant="outline"
                onClick={handleGenerateSummary}
              >
                {isGeneratingSummary ? '⏳ 生成中...' : '📄 生成报告问诊摘要'}
              </SecondaryButton>
            </div>

            {/* 报告问诊摘要 */}
            {reportSummary && (
              <div id="report-summary-section" className="result-section">
                <h3 className="result-section-title">📋 报告问诊摘要</h3>

                <Card>
                  <div className="card-label"><span className="card-label-icon">🎯</span>问诊目的</div>
                  <p className="card-text">{reportSummary.chiefComplaint}</p>
                </Card>

                <Card>
                  <div className="card-label"><span className="card-label-icon">📝</span>报告重点摘要</div>
                  <p className="card-text">{reportSummary.reportSummary}</p>
                </Card>

                {reportSummary.abnormalItems && reportSummary.abnormalItems.length > 0 && (
                  <Card>
                    <div className="card-label"><span className="card-label-icon">🔴</span>异常指标</div>
                    <div className="abnormal-list">
                      {reportSummary.abnormalItems.map((item, i) => (
                        <div key={i} className="abnormal-item">
                          <p className="abnormal-meaning">{item}</p>
                        </div>
                      ))}
                    </div>
                  </Card>
                )}

                {reportSummary.recommendedDepartments && reportSummary.recommendedDepartments.length > 0 && (
                  <Card>
                    <div className="card-label"><span className="card-label-icon">🏥</span>建议咨询科室</div>
                    <div className="dept-tags">
                      {reportSummary.recommendedDepartments.map((d, i) => (
                        <span key={d} className={`dept-tag ${i === 0 ? 'dept-tag--primary' : ''}`}>{d}</span>
                      ))}
                    </div>
                  </Card>
                )}

                {reportSummary.questionsForDoctor && reportSummary.questionsForDoctor.length > 0 && (
                  <Card>
                    <div className="card-label"><span className="card-label-icon">❓</span>建议向医生确认的问题</div>
                    <ol className="question-list">
                      {reportSummary.questionsForDoctor.map((q, i) => (
                        <li key={i} className="question-item">{q}</li>
                      ))}
                    </ol>
                  </Card>
                )}

                <Card className="result-card--risk">
                  <div className="card-label"><span className="card-label-icon">⚠️</span>风险提醒</div>
                  <p className="card-text">{reportSummary.riskWarning}</p>
                </Card>
              </div>
            )}

            <p className="report-disclaimer">⚕️ {SAFETY_DISCLAIMER}</p>
          </div>
        )}
      </main>
    </div>
  )
}
