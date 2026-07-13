import './Buttons.css'

export default function PrimaryButton({ children, onClick, className = '' }) {
  return (
    <button className={`btn-primary ${className}`} onClick={onClick}>
      {children}
    </button>
  )
}
