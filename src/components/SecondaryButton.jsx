import './Buttons.css'

export default function SecondaryButton({ children, onClick, variant = 'filled', className = '' }) {
  const cls = variant === 'outline' ? 'btn-secondary-outline' : 'btn-secondary-filled'
  return (
    <button className={`${cls} ${className}`} onClick={onClick}>
      {children}
    </button>
  )
}
