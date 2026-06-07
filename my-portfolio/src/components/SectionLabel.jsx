export default function SectionLabel({ children, dark = false, style = {} }) {
  return (
    <p
      style={{
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        color: dark ? 'rgba(255,255,255,0.35)' : '#a8a8a0',
        marginBottom: 20,
        ...style,
      }}
    >
      {children}
    </p>
  )
}
