import { useRef } from 'react'

export function useDragScroll() {
  const ref = useRef(null)
  const isDown = useRef(false)
  const startX = useRef(0)
  const scrollLeft = useRef(0)

  const onMouseDown = (e) => {
    if (!ref.current) return
    isDown.current = true
    ref.current.classList.add('grabbing')
    startX.current = e.pageX - ref.current.offsetLeft
    scrollLeft.current = ref.current.scrollLeft
  }
  const onMouseLeave = () => {
    isDown.current = false
    ref.current?.classList.remove('grabbing')
  }
  const onMouseUp = () => {
    isDown.current = false
    ref.current?.classList.remove('grabbing')
  }
  const onMouseMove = (e) => {
    if (!isDown.current || !ref.current) return
    e.preventDefault()
    const x = e.pageX - ref.current.offsetLeft
    const walk = (x - startX.current) * 1.5
    ref.current.scrollLeft = scrollLeft.current - walk
  }
  return { ref, onMouseDown, onMouseLeave, onMouseUp, onMouseMove }
}
