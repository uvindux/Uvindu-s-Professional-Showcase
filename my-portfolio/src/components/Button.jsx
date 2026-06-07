export default function Button({ children, variant = 'primary', href, onClick, style = {}, className = '' }) {
  const classMap = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    booking: 'btn-booking',
    nav: 'btn-nav',
    white: 'btn-white',
  }
  const cls = `${classMap[variant] || 'btn-primary'} ${className}`.trim()

  if (href) {
    return (
      <a href={href} onClick={onClick} className={cls} style={style}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" onClick={onClick} className={cls} style={style}>
      {children}
    </button>
  )
}
