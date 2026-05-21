import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { usePageTransition } from '../components/TransitionContext'

const cards = [
  {
    to: '/sobre',
    icon: '◈',
    title: 'Sobre',
    desc: 'Conheça a stack por trás do projeto: React Router + GSAP em ação.',
    gradient: 'linear-gradient(135deg, rgba(61,90,153,0.4), rgba(128,147,184,0.2))',
  },
  {
    to: '/contato',
    icon: '◎',
    title: 'Contato',
    desc: 'Fale com a gente. Nossa equipe responde rápido.',
    gradient: 'linear-gradient(135deg, rgba(45,80,137,0.4), rgba(100,130,180,0.2))',
  },
]

export const Home = () => {
  const containerRef = useRef(null)
  const { navigateTo } = usePageTransition()

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set('.blob-1, .blob-2', { opacity: 0 })

      const tl = gsap.timeline({ delay: 0.05 })
      tl.to('.blob-1', { opacity: 1, duration: 1.2, ease: 'power2.out' })
        .to('.blob-2', { opacity: 1, duration: 1.2, ease: 'power2.out' }, '-=1')
        .from('.eyebrow', { opacity: 0, y: 16, duration: 0.5 }, '-=0.6')
        .from('.hero-title', { opacity: 0, y: 50, duration: 0.7, ease: 'power3.out' }, '-=0.3')
        .from('.hero-sub', { opacity: 0, y: 24, duration: 0.55 }, '-=0.35')
        .from('.nav-card', { opacity: 0, y: 40, stagger: 0.14, duration: 0.5, ease: 'power3.out' }, '-=0.25')
        .from('.badge', { opacity: 0, scale: 0.85, duration: 0.4 }, '-=0.2')

      gsap.to('.blob-1', { x: 40, y: -30, duration: 5, repeat: -1, yoyo: true, ease: 'sine.inOut' })
      gsap.to('.blob-2', { x: -30, y: 40, duration: 6, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 1.5 })
      gsap.to('.blob-3', { x: 20, y: 20, duration: 7, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 3 })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={containerRef}
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(140deg, #080E1F 0%, #0F1B35 40%, #1A2F5C 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '7rem 2rem 3rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background blobs */}
      <div className="blob-1" style={{
        position: 'absolute', width: '700px', height: '700px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(61,90,153,0.18) 0%, transparent 65%)',
        top: '-120px', right: '-120px', pointerEvents: 'none',
      }} />
      <div className="blob-2" style={{
        position: 'absolute', width: '500px', height: '500px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(128,147,184,0.12) 0%, transparent 65%)',
        bottom: '-80px', left: '-80px', pointerEvents: 'none',
      }} />
      <div className="blob-3" style={{
        position: 'absolute', width: '300px', height: '300px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(45,80,137,0.1) 0%, transparent 70%)',
        top: '40%', left: '10%', pointerEvents: 'none',
      }} />

      {/* Grid lines decoration */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'linear-gradient(rgba(128,147,184,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(128,147,184,0.04) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      {/* Content */}
      <span className="eyebrow" style={{
        color: '#8093B8', fontSize: '0.78rem', fontWeight: '700',
        letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '1.2rem',
        border: '1px solid rgba(128,147,184,0.25)', padding: '0.3rem 0.9rem',
        borderRadius: '50px',
      }}>
        React Router · GSAP
      </span>

      <h1 className="hero-title" style={{
        color: '#fff', fontSize: 'clamp(3rem, 8vw, 6.5rem)', fontWeight: '900',
        textAlign: 'center', lineHeight: 1.05, marginBottom: '1.5rem',
        maxWidth: '850px', letterSpacing: '-0.02em',
      }}>
        Navegar nunca<br />
        foi tão{' '}
        <span style={{
          background: 'linear-gradient(90deg, #8093B8, #B8C8F0)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}>
          fluido
        </span>
      </h1>

      <p className="hero-sub" style={{
        color: 'rgba(255,255,255,0.5)', fontSize: '1.1rem', textAlign: 'center',
        marginBottom: '3.5rem', maxWidth: '480px', lineHeight: 1.7,
      }}>
        Uma SPA com transições suaves entre páginas usando GSAP.<br />
        Experimente clicar nos cards abaixo.
      </p>

      <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        {cards.map(({ to, icon, title, desc, gradient }) => (
          <div
            key={to}
            className="nav-card"
            onClick={() => navigateTo(to)}
            style={{
              background: gradient,
              border: '1px solid rgba(128,147,184,0.2)',
              borderRadius: '24px',
              padding: '2.2rem',
              width: '270px',
              cursor: 'pointer',
              backdropFilter: 'blur(12px)',
              transition: 'transform 0.25s, border-color 0.25s, box-shadow 0.25s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-6px)'
              e.currentTarget.style.borderColor = 'rgba(128,147,184,0.5)'
              e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,0.4)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.borderColor = 'rgba(128,147,184,0.2)'
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            <div style={{
              fontSize: '2.2rem', color: '#8093B8', marginBottom: '1.2rem',
              width: '52px', height: '52px', display: 'flex', alignItems: 'center',
              justifyContent: 'center', background: 'rgba(128,147,184,0.1)',
              borderRadius: '14px',
            }}>
              {icon}
            </div>
            <h3 style={{ color: '#fff', fontSize: '1.25rem', fontWeight: '700', marginBottom: '0.6rem' }}>
              {title}
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem', lineHeight: 1.6 }}>
              {desc}
            </p>
            <div style={{
              marginTop: '1.5rem', color: '#8093B8', fontSize: '0.85rem',
              fontWeight: '600', letterSpacing: '0.05em',
              display: 'flex', alignItems: 'center', gap: '0.4rem',
            }}>
              Explorar →
            </div>
          </div>
        ))}
      </div>

      <div className="badge" style={{
        marginTop: '3.5rem', padding: '0.45rem 1.1rem',
        border: '1px solid rgba(128,147,184,0.2)', borderRadius: '50px',
        color: 'rgba(255,255,255,0.3)', fontSize: '0.78rem', letterSpacing: '0.08em',
      }}>
        ✦ Animações com GSAP 3.15
      </div>
    </div>
  )
}
