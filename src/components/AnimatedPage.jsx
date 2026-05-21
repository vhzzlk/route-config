import { useRef, useLayoutEffect } from 'react'
import { gsap } from 'gsap'

export const AnimatedPage = ({ children, style = {} }) => {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(ref.current.children, {
        opacity: 0,
        y: 28,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.15,
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={ref} style={style}>
      {children}
    </div>
  )
}
