export default function Button({ children, href, variant = 'primary', ...props }) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-cyan-300/70'
  const variants = {
    primary: 'bg-cyan-300 text-slate-950 shadow-lg shadow-cyan-300/20 hover:bg-cyan-200',
    secondary:
      'border border-white/15 bg-white/5 text-white/90 backdrop-blur hover:border-white/25 hover:bg-white/10',
  }
  const className = `${baseClasses} ${variants[variant] ?? variants.primary}`

  if (href) {
    return (
      <a className={className} href={href} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button className={className} {...props}>
      {children}
    </button>
  )
}