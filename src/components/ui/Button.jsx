import { ArrowUpRight } from 'lucide-react'

/**
 * One button, three tones. Renders an <a> when href is given, otherwise a
 * native <button> so keyboard and screen-reader behaviour stays correct.
 */
export default function Button({
  children,
  href,
  tone = 'fill',
  withArrow = false,
  className = '',
  type = 'button',
  ...rest
}) {
  const classes = ['btn', `btn--${tone}`, className].filter(Boolean).join(' ')
  const content = (
    <>
      {children}
      {withArrow ? <ArrowUpRight aria-hidden="true" strokeWidth={1.6} /> : null}
    </>
  )

  if (href) {
    return (
      <a className={classes} href={href} {...rest}>
        {content}
      </a>
    )
  }

  return (
    <button className={classes} type={type} {...rest}>
      {content}
    </button>
  )
}

export function ArrowLink({ children, href = '#contact', className = '', ...rest }) {
  return (
    <a className={['link-arrow', className].filter(Boolean).join(' ')} href={href} {...rest}>
      {children}
      <ArrowUpRight aria-hidden="true" strokeWidth={1.6} />
    </a>
  )
}
