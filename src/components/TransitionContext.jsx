import { createContext, useContext, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { gsap } from 'gsap'

const PageTransitionContext = createContext({})

export const usePageTransition = () => useContext(PageTransitionContext)

export const TransitionProvider = ({ children }) => {
  const overlayRef = useRef(null)
  const navigate = useNavigate()

  const navigateTo = (to) => {
    const overlay = overlayRef.current

    gsap.timeline()
      .set(overlay, { display: 'block' })
      .fromTo(
        overlay,
        { scaleY: 0, transformOrigin: 'bottom' },
        { scaleY: 1, duration: 0.38, ease: 'power3.inOut' }
      )
      .call(() => navigate(to))
      .set(overlay, { transformOrigin: 'top' })
      .to(overlay, {
        scaleY: 0,
        duration: 0.38,
        ease: 'power3.inOut',
        onComplete: () => gsap.set(overlay, { display: 'none' }),
      })
  }

  return (
    <PageTransitionContext.Provider value={{ navigateTo }}>
      {children}
      <div
        ref={overlayRef}
        style={{
          display: 'none',
          position: 'fixed',
          inset: 0,
          background: 'linear-gradient(135deg, #1E3A6E, #3D5A99)',
          zIndex: 9999,
          pointerEvents: 'none',
        }}
      />
    </PageTransitionContext.Provider>
  )
}
