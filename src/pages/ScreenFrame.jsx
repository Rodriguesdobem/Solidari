import { useState } from 'react'
import { useLocation, Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'

const navItems = [
  { key: 'dashboard', label: 'Dashboard', to: '/dashboard' },
  { key: 'ranking', label: 'Ranking', to: '/ranking' },
  { key: 'campaigns', label: 'Campanhas', to: '/campaigns' },
  { key: 'profile', label: 'Perfil', to: '/profile' },
]

export default function ScreenFrame({ children }) {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const [showModal, setShowModal] = useState(false)

  function handleLogout() {
    logout()
  }

  if (!user) return <Navigate to="/" replace />

  return (
    <div className="app">
      <nav className="nav">
        <div className="logo">Solidari</div>

        <div className="nav-links">
          {navItems.map((item) => (
            <Link
              key={item.key}
              className={`nav-btn ${location.pathname === item.to ? 'active' : ''}`}
              to={item.to}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div className="nav-avatar">{user.initials}</div>
          <button
            onClick={() => setShowModal(true)}
            style={{ background: 'none', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '8px', padding: '5px 10px', fontSize: '12px', color: 'rgba(255,255,255,0.5)', cursor: 'pointer', fontFamily: 'DM Sans,sans-serif' }}
          >
            Sair
          </button>
        </div>
      </nav>

      {children}

      {showModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: '#fff', borderRadius: '16px', padding: '28px 24px', width: '300px', textAlign: 'center', boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}>
            <div style={{ fontSize: '36px', marginBottom: '12px' }}>👋</div>
            <div style={{ fontFamily: 'Fraunces,serif', fontSize: '18px', fontWeight: 600, color: 'var(--brand-dark)', marginBottom: '8px' }}>Quer mesmo sair?</div>
            <div style={{ fontSize: '13px', color: '#666', marginBottom: '24px', lineHeight: 1.5 }}>Você será redirecionado para a página inicial da plataforma.</div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={() => setShowModal(false)}
                style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.12)', background: '#fff', fontFamily: 'DM Sans,sans-serif', fontSize: '14px', cursor: 'pointer', color: '#444' }}
              >
                Cancelar
              </button>
              <button
                onClick={handleLogout}
                style={{ flex: 1, padding: '10px', borderRadius: '8px', border: 'none', background: '#ff6b6b', fontFamily: 'DM Sans,sans-serif', fontSize: '14px', fontWeight: 500, cursor: 'pointer', color: '#fff' }}
              >
                Sair
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
