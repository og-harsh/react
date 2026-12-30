import { useMagnetic } from '../hooks/useMagnetic'

export default function MagneticButton({
  as = 'button',
  children,
  className = '',
  strength = 0.25,
  ...props
}) {
  const ref = useMagnetic(strength)
  const Component = as

  return (
    <Component ref={ref} className={className} {...props}>
      {children}
    </Component>
  )
}
