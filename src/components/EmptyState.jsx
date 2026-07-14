import './EmptyState.css'

export default function EmptyState({ icon = '📭', text = '暂无内容' }) {
  return (
    <div className="empty-state">
      <span className="empty-icon">{icon}</span>
      <p className="empty-text">{text}</p>
    </div>
  )
}
