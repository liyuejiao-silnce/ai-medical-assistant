import './TopBar.css'

export default function TopBar({ title, onBack }) {
  return (
    <header className="topbar">
      <button className="topbar-back" onClick={onBack}>
        ← 返回
      </button>
      <span className="topbar-title">{title}</span>
      <div className="topbar-spacer"></div>
    </header>
  )
}
