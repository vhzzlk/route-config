import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { usePageTransition } from '../components/TransitionContext'

const contacts = [
  { icon: '✉', label: 'Email', value: 'oi@route.dev' },
  { icon: '◎', label: 'GitHub', value: 'github.com/route' },
  { icon: '◈', label: 'Discord', value: 'discord.gg/route' },
]

export const Contato = () => {
  const containerRef = useRef(null)
  const { navigateTo } = usePageTransition()

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.1 })
      tl.from('.contato-tag', { opacity: 0, y: 12, duration: 0.4 })
        .from('.contato-title', { opacity: 0, y: 40, duration: 0.6, ease: 'power3.out' }, '-=0.2')
        .from('.contato-desc', { opacity: 0, y: 20, duration: 0.5 }, '-=0.3')
        .from('.contact-card', { opacity: 0, y: 30, stagger: 0.12, duration: 0.45, ease: 'power3.out' }, '-=0.2')
        .from('.contato-btns', { opacity: 0, y: 16, duration: 0.4 }, '-=0.1')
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
        alignItems: 'center',
        justifyContent: 'center',
        padding: '7rem 2rem 3rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'linear-gradient(rgba(128,147,184,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(128,147,184,0.04) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      <div style={{ maxWidth: '580px', width: '100%', position: 'relative' }}>
        <span className="contato-tag" style={{
          display: 'inline-block', color: '#8093B8', fontSize: '0.78rem', fontWeight: '700',
          letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '1.2rem',
          border: '1px solid rgba(128,147,184,0.25)', padding: '0.3rem 0.9rem', borderRadius: '50px',
        }}>
          Entre em Contato
        </span>

        <h1 className="contato-title" style={{
          color: '#fff', fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', fontWeight: '900',
          lineHeight: 1.15, marginBottom: '1.2rem', letterSpacing: '-0.02em',
        }}>
          Fale com<br />
          <span style={{
            background: 'linear-gradient(90deg, #8093B8, #B8C8F0)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>
            a gente
          </span>
        </h1>

        <p className="contato-desc" style={{
          color: 'rgba(255,255,255,0.55)', fontSize: '1rem', lineHeight: 1.75,
          marginBottom: '2.5rem',
        }}>
          Tem dúvidas, sugestões ou quer colaborar? Escolha o canal que preferir
          e entraremos em contato o mais rápido possível.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2.5rem' }}>
          {contacts.map(({ icon, label, value }) => (
            <div
              key={label}
              className="contact-card"
              style={{
                display: 'flex', alignItems: 'center', gap: '1.25rem',
                background: 'rgba(128,147,184,0.07)',
                border: '1px solid rgba(128,147,184,0.15)',
                borderRadius: '16px', padding: '1.2rem 1.5rem',
                cursor: 'default',
                transition: 'background 0.2s, border-color 0.2s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(128,147,184,0.12)'
                e.currentTarget.style.borderColor = 'rgba(128,147,184,0.35)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'rgba(128,147,184,0.07)'
                e.currentTarget.style.borderColor = 'rgba(128,147,184,0.15)'
              }}
            >
              <div style={{
                width: '44px', height: '44px', borderRadius: '12px',
                background: 'rgba(128,147,184,0.15)', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                fontSize: '1.3rem', color: '#8093B8', flexShrink: 0,
              }}>
                {icon}
              </div>
              <div>
                <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.78rem', fontWeight: '600', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  {label}
                </div>
                <div style={{ color: '#fff', fontSize: '1rem', fontWeight: '600', marginTop: '0.2rem' }}>
                  {value}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="contato-btns" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <button onClick={() => navigateTo('/')} style={btnSecondary}>
            ← Home
          </button>
          <button onClick={() => navigateTo('/sobre')} style={btnPrimary}>
            Sobre Nós →
          </button>
        </div>
      </div>
    </div>
  )
}

const btnPrimary = {
  padding: '0.75rem 1.75rem', border: 'none', borderRadius: '12px',
  background: 'linear-gradient(135deg, #3D5A99, #5B7FBB)', color: '#fff',
  fontWeight: '700', fontSize: '0.95rem', cursor: 'pointer',
  transition: 'transform 0.2s',
}

const btnSecondary = {
  padding: '0.75rem 1.75rem', border: '1px solid rgba(128,147,184,0.3)',
  borderRadius: '12px', background: 'transparent', color: 'rgba(255,255,255,0.7)',
  fontWeight: '600', fontSize: '0.95rem', cursor: 'pointer',
}
