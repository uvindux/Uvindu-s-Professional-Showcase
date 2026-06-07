import { useNavScroll } from '../hooks/useNavScroll'

export default function StickyBook() {
  const visible = useNavScroll(400)
  return (
    <a href="#booking" className={`sticky-book${visible ? ' visible' : ''}`}>
      Book a Call →
    </a>
  )
}
