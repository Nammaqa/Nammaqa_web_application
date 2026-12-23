import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { LinkProps } from 'react-router-dom'

type ButtonProps = {
  children: ReactNode
  variant?: string
} & (
  | ({ to: LinkProps['to']; type?: never } & Omit<LinkProps, 'children' | 'className' | 'to' | 'type'>)
  | ({ to?: undefined; type?: ButtonHTMLAttributes<HTMLButtonElement>['type'] } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className' | 'type'>)
)

function Button(props: ButtonProps) {
  const className = `button button--${props.variant ?? 'primary'}`

  if (props.to !== undefined) {
    const { children, to, variant: _variant, type: _type, ...linkProps } = props
    return (
      <Link className={className} to={to} {...linkProps}>
        {children}
      </Link>
    )
  }

  const { children, to: _to, variant: _variant, type = 'button', ...buttonProps } = props
  return (
    <button className={className} type={type} {...buttonProps}>
      {children}
    </button>
  )
}

export default Button
