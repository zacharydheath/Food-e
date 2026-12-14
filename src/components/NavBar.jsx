import { useNavigate, useLocation } from 'react-router-dom'
import Logo from './Logo'

export default function NavBar({ onShuffle }) {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      background: 'rgba(18,18,18,0.95)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid #222',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0.75rem 1rem',
      paddingTop: 'calc(0.75rem + env(safe-area-inset-top))',
    }}>
      <span style={{ color: '#c8a96e', fontWeight: 700, fontSize: '1.2rem', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
        onClick={() => navigate('/')}>
        <Logo size={24} /> Food-e
      </span>
      <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
        <NavIcon label="⭐" title="Favorites" onClick={() => navigate('/favorites')} active={location.pathname === '/favorites'} />
        <NavIcon label="🔀" title="Shuffle" onClick={onShuffle} />
        <NavIcon label="📚" title="Recipe Books" onClick={() => navigate('/books')} active={location.pathname.startsWith('/books')} />
        <NavIcon label="⚙️" title="Settings" onClick={() => navigate('/settings')} active={location.pathname === '/settings'} />
      </div>
    </div>
  )
}

function NavIcon({ label, title, onClick, active }) {
  return (
    <button
      onClick={onClick}
      title={title}
      style={{
        background: 'none',
        border: 'none',
        fontSize: '1.3rem',
        cursor: 'pointer',
        padding: '0.2rem',
        opacity: active ? 1 : 0.7,
        filter: active ? 'none' : 'grayscale(0.3)',
      }}
    >
      {label}
    </button>
  )
}
