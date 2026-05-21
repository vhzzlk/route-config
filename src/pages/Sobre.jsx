import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { usePageTransition } from '../components/TransitionContext'

const stack = [
  { name: 'React 19', desc: 'UI declarativa com hooks modernos.' },
  { name: 'React Router v7', desc: 'Roteamento client-side sem esforço.' },
  { name: 'GSAP 3', desc: 'Animações de alto desempenho.' },
  { name: 'Vite 8', desc: 'Build ultrarrápido com HMR.' },
]

export const Sobre = () => {
  const containerRef = useRef(null)
  const { navigateTo } = usePageTransition()

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.1 })
      tl.from('.sobre-tag', { opacity: 0, y: 12, duration: 0.4 })
        .from('.sobre-title', { opacity: 0, y: 40, duration: 0.6, ease: 'power3.out' }, '-=0.2')
        .from('.sobre-desc', { opacity: 0, y: 20, duration: 0.5 }, '-=0.3')
        .from('.stack-item', { opacity: 0, x: -30, stagger: 0.1, duration: 0.45, ease: 'power3.out' }, '-=0.2')
        .from('.sobre-btns', { opacity: 0, y: 16, duration: 0.4 }, '-=0.1')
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

      <div style={{ maxWidth: '640px', width: '100%', position: 'relative' }}>
        <span className="sobre-tag" style={{
          display: 'inline-block', color: '#8093B8', fontSize: '0.78rem', fontWeight: '700',
          letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '1.2rem',
          border: '1px solid rgba(128,147,184,0.25)', padding: '0.3rem 0.9rem', borderRadius: '50px',
        }}>
          Sobre o Projeto
        </span>

        <h1 className="sobre-title" style={{
          color: '#fff', fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', fontWeight: '900',
          lineHeight: 1.15, marginBottom: '1.2rem', letterSpacing: '-0.02em',
        }}>
          Uma SPA animada<br />
          <span style={{
            background: 'linear-gradient(90deg, #8093B8, #B8C8F0)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>
            do começo ao fim
          </span>
        </h1>

        <p className="sobre-desc" style={{
          color: 'rgba(255,255,255,0.55)', fontSize: '1rem', lineHeight: 1.75,
          marginBottom: '2.5rem',
        }}>
          Este projeto demonstra a integração entre React Router e GSAP para criar
          transições de página fluidas e animações de entrada. Cada clique de navegação
          dispara uma animação coordenada via contexto global.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2.5rem' }}>
          {stack.map(({ name, desc }) => (
            <div
              key={name}
              className="stack-item"
              style={{
                display: 'flex', alignItems: 'center', gap: '1rem',
                background: 'rgba(128,147,184,0.07)',
                border: '1px solid rgba(128,147,184,0.15)',
                borderRadius: '14px', padding: '1rem 1.25rem',
              }}
            >
              <div style={{
                width: '8px', height: '8px', borderRadius: '50%',
                background: '#8093B8', flexShrink: 0,
              }} />
              <div>
                <strong style={{ color: '#fff', fontSize: '0.95rem' }}>{name}</strong>
                <span style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.88rem', marginLeft: '0.6rem' }}>
                  — {desc}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="sobre-btns" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <button onClick={() => navigateTo('/')} style={btnSecondary}>
            ← Home
          </button>
          <button onClick={() => navigateTo('/contato')} style={btnPrimary}>
            Fale Conosco →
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
  transition: 'transform 0.2s, box-shadow 0.2s',
}

const btnSecondary = {
  padding: '0.75rem 1.75rem', border: '1px solid rgba(128,147,184,0.3)',
  borderRadius: '12px', background: 'transparent', color: 'rgba(255,255,255,0.7)',
  fontWeight: '600', fontSize: '0.95rem', cursor: 'pointer',
  transition: 'border-color 0.2s, color 0.2s',
}
