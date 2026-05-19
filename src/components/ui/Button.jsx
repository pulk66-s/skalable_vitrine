export function ButtonPrimary({ children, onClick, href, className = '' }) {
  const classes = `inline-flex items-center gap-2 px-6 py-3 bg-brand-blue text-white font-medium rounded-lg hover:bg-brand-blue-light transition-colors duration-200 ${className}`

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    )
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  )
}

export function ButtonOutline({ children, onClick, href, className = '' }) {
  const classes = `inline-flex items-center gap-2 px-6 py-3 border border-brand-border text-white font-medium rounded-lg hover:border-brand-blue hover:text-brand-blue transition-colors duration-200 ${className}`

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    )
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  )
}
