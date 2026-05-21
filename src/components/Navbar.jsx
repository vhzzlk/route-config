import { useLocation } from 'react-router-dom'
import logo from '../assets/Logo.svg'
import { usePageTransition } from './TransitionContext'

const links = [
  { to: '/', label: 'Home' },
  { to: '/sobre', label: 'Sobre' },
  { to: '/contato', label: 'Contato' },
]

export const Navbar = () => {
  const { navigateTo } = usePageTransition()
  const { pathname } = useLocation()

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '1rem 3rem',
      background: 'rgba(10, 20, 48, 0.75)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid rgba(128, 147, 184, 0.15)',
      zIndex: 100,
    }}>
      <img
        src={logo}
        alt="Logo"
        style={{ height: '28px', cursor: 'pointer', filter: 'brightness(1.4)' }}
        onClick={() => navigateTo('/')}
      />
      <div style={{ display: 'flex', gap: '2.5rem' }}>
        {links.map(({ to, label }) => (
          <span
            key={to}
            onClick={() => navigateTo(to)}
            style={{
              cursor: 'pointer',
              fontWeight: pathname === to ? '700' : '500',
              color: pathname === to ? '#8093B8' : 'rgba(255,255,255,0.6)',
              fontSize: '0.95rem',
              transition: 'color 0.2s',
              letterSpacing: '0.02em',
            }}
          >
            {label}
          </span>
        ))}
      </div>
    </nav>
  )
}
