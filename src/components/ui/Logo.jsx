import { useId } from 'react'

/**
 * Brand mark. The frame is a folded "G"/"P" block built from four bars —
 * the same geometry used across print and social.
 */
export function LogoMark({ size = 30, tone = 'ink' }) {
  const base = tone === 'paper' ? '#FAF9F7' : 'currentColor'
  return (
    <svg
      aria-hidden="true"
      className="logo-mark"
      width={size}
      height={size}
      viewBox="0 0 30 30"
      fill="none"
    >
      <path d="M3 4.5h24v5.2H9.4v4.4H21v5.2H9.4v5.2h17.6V30H3V4.5Z" fill={base} />
      <path d="M21 4.5h6v5.2h-6z" fill="#7138D8" />
      <path d="M3 14.1h6v5.2H3z" fill="#F17BB7" />
      <path d="M21 24.5h6v5.2h-6z" fill="#A855F7" />
    </svg>
  )
}

export default function Logo({ href = '#home', tone = 'ink', compact = false }) {
  const id = useId()
  return (
    <a className="logo" href={href} aria-label="GPN Digital Genz — home" data-tone={tone}>
      <LogoMark tone={tone} />
      <span className="logo-word" aria-hidden="true">
        <b>GPN</b>
        <span id={id}>{compact ? 'Genz' : 'Digital Genz'}</span>
      </span>
    </a>
  )
}
