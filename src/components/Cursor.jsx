import { useEffect, useRef } from 'react'

export default function Cursor() {
  const halo = useRef(null)

  useEffect(() => {
    const element = halo.current
    const move = event => {
      if (event.pointerType !== 'mouse') return
      element.style.setProperty('--pointer-x', `${event.clientX}px`)
      element.style.setProperty('--pointer-y', `${event.clientY}px`)
      element.dataset.visible = 'true'
      element.dataset.interactive = Boolean(event.target.closest?.('a, button, input, textarea, select, summary'))
    }
    const hide = () => { element.dataset.visible = 'false' }

    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', hide)
    window.addEventListener('blur', hide)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', hide)
      window.removeEventListener('blur', hide)
    }
  }, [])

  return <div className="cursor-halo" aria-hidden="true" ref={halo} />
}
