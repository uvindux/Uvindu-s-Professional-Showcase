import { useRef } from 'react'

export function useCardTilt() {
  const ref = useRef(null)
  const onMouseMove = (e) => {
    const card = ref.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = (e.clientX - cx) / (rect.width / 2)
    const dy = (e.clientY - cy) / (rect.height / 2)
    card.style.transform = `perspective(600px) rotateX(${-dy * 6}deg) rotateY(${dx * 6}deg) scale(1.02)`
    card.style.transition = 'transform 0.05s linear'
  }
  const onMouseLeave = () => {
    const card = ref.current
    if (!card) return
    card.style.transform = 'perspective(600px) rotateX(0) rotateY(0) scale(1)'
    card.style.transition = 'transform 0.5s cubic-bezier(0.22,1,0.36,1)'
  }
  return { ref, onMouseMove, onMouseLeave }
}
