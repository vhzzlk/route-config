import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import bichao from '../assets/Bichao.svg'
import logo from '../assets/Logo.svg'
import { usePageTransition } from '../components/TransitionContext'

export const Page404 = () => {
  const containerRef = useRef(null)
  const { navigateTo } = usePageTransition()

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.05 })
      tl.from('.p404-nav', { opacity: 0, y: -20, duration: 0.5 })
        .from('.p404-yeti', { opacity: 0, x: -60, duration: 0.7, ease: 'power3.out' }, '-=0.1')
        .from('.p404-title', { opacity: 0, x: 60, duration: 0.6, ease: 'power3.out' }, '-=0.6')
        .from('.p404-sub', { opacity: 0, y: 20, duration: 0.5 }, '-=0.3')
        .from('.p404-btn', { opacity: 0, y: 16, duration: 0.4 }, '-=0.2')

      gsap.to('.p404-yeti', {
        y: -12, duration: 2.5, repeat: -1, yoyo: true, ease: 'sine.inOut',
      })
    }, containerRef)
    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        inset: 0,
        overflow: 'hidden',
        backgroundColor: '#fff',
        fontFamily: "'Segoe UI', system-ui, sans-serif",
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Navbar */}
      <nav className="p404-nav" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '1.1rem 3rem',
        borderBottom: '1px solid #f0f0f0',
        flexShrink: 0,
      }}>
        <img src={logo} alt="Logo" style={{ height: '26px' }} />

        <div style={{ display: 'flex', gap: '2rem' }}>
          {['Illustrations ▾', 'Documentation', 'About'].map(label => (
            <span key={label} style={{ color: '#444', fontWeight: '500', fontSize: '0.92rem', cursor: 'pointer' }}>
              {label}
            </span>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button style={{
            padding: '0.45rem 1.2rem', border: '1px solid #ddd', borderRadius: '8px',
            background: '#fff', cursor: 'pointer', fontWeight: '500', fontSize: '0.88rem',
          }}>Login</button>
          <button style={{
            padding: '0.45rem 1.2rem', border: 'none', borderRadius: '8px',
            background: '#3D5A99', color: '#fff', cursor: 'pointer',
            fontWeight: '600', fontSize: '0.88rem',
          }}>Sign up</button>
        </div>
      </nav>

      {/* Main */}
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '4rem',
        padding: '2rem 4rem',
        overflow: 'hidden',
      }}>
        {/* Yeti */}
        <div style={{ display: 'flex', alignItems: 'flex-end', flexShrink: 0 }}>
          <img
            className="p404-yeti"
            src={bichao}
            alt="Bigfoot"
            style={{ height: 'min(75vh, 560px)', width: 'auto' }}
          />
        </div>

        {/* Text */}
        <div style={{ flexShrink: 0 }}>
          <h1 className="p404-title" style={{
            fontSize: 'clamp(4rem, 7vw, 7rem)',
            fontWeight: '900',
            color: '#3D5A99',
            margin: '0 0 0.6rem',
            lineHeight: 1,
            letterSpacing: '-2px',
          }}>OOPS!</h1>

          <p className="p404-sub" style={{
            fontSize: 'clamp(1.2rem, 2.5vw, 1.7rem)',
            color: '#7a8fbe',
            marginBottom: '2.5rem',
            lineHeight: '1.45',
            fontWeight: '500',
          }}>
            Looks like big foot<br />has broken the link
          </p>

          <button
            className="p404-btn"
            onClick={() => navigateTo('/')}
            style={{
              padding: '1rem 2.8rem',
              backgroundColor: '#3D5A99',
              color: '#fff',
              border: 'none',
              borderRadius: '50px',
              fontWeight: '700',
              fontSize: '1rem',
              cursor: 'pointer',
              boxShadow: '0 8px 30px rgba(61,90,153,0.35)',
              transition: 'transform 0.2s, box-shadow 0.2s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-3px)'
              e.currentTarget.style.boxShadow = '0 12px 40px rgba(61,90,153,0.45)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 8px 30px rgba(61,90,153,0.35)'
            }}
          >
            Back to homepage
          </button>
        </div>
      </div>
    </div>
  )
}
