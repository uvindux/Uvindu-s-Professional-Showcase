import { useScrollReveal } from '../hooks/useScrollReveal'

export default function ScrollReveal({ children, delay = 0, style = {}, as: Tag = 'div', ...rest }) {
  const { ref, visible } = useScrollReveal()
  return (
    <Tag
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(32px)',
        transition: `opacity 0.8s cubic-bezier(0.22,1,0.36,1) ${delay}s, transform 0.8s cubic-bezier(0.22,1,0.36,1) ${delay}s`,
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
