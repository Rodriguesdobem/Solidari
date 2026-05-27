import { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'

export default function Login() {
  const { login, user } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  if (user) return <Navigate to="/dashboard" replace />

  function handleSubmit(e) {
    e.preventDefault()
    const ok = login(email, password)
    if (ok) {
      navigate('/dashboard')
    } else {
      setError('Preencha e-mail e senha para continuar.')
    }
  }

  return (
    <div className="login-wrap" style={{ position: 'relative' }}>
      <button
        onClick={() => navigate('/')}
        style={{ position: 'absolute', top: '16px', left: '16px', background: 'none', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '8px', padding: '6px 14px', fontSize: '12px', color: 'rgba(255,255,255,0.5)', cursor: 'pointer', fontFamily: 'DM Sans,sans-serif', display: 'flex', alignItems: 'center', gap: '6px' }}
      >
        ← Voltar
      </button>
      <div className="login-left">
        <div className="login-biglogo">
          Solidari
        </div>
        <div className="login-tagline">
          Transforme cada real em impacto real. Doe, ganhe pontos, inspire outros.
        </div>

        <div className="login-feature">
          <div className="login-feat-icon">🏆</div>
          <div className="login-feat-text">
            <strong>Gamificação com propósito</strong>
            Compete no ranking e desbloqueie conquistas enquanto muda vidas.
          </div>
        </div>

        <div className="login-feature">
          <div className="login-feat-icon">🏪</div>
          <div className="login-feat-text">
            <strong>Parcerias que multiplicam</strong>
            Cada compra em empresas parceiras vira doação automática.
          </div>
        </div>

        <div className="login-feature">
          <div className="login-feat-icon">📊</div>
          <div className="login-feat-text">
            <strong>Transparência total</strong>
            Veja exatamente o impacto de cada centavo doado.
          </div>
        </div>
      </div>

      <div className="login-right">
        <div style={{ fontFamily: 'Fraunces,serif', fontSize: '18px', fontWeight: '500', color: '#fff', marginBottom: '4px' }}>
          Entrar na plataforma
        </div>
        <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginBottom: '4px' }}>
          Acesse sua conta Solidari
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-label">E-mail</div>
          <input
            className="form-input"
            type="email"
            placeholder="seu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <div className="form-label">Senha</div>
          <input
            className="form-input"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && (
            <div style={{ fontSize: '12px', color: '#ff6b6b', marginTop: '10px' }}>{error}</div>
          )}

          <button className="form-submit" type="submit">Entrar</button>
        </form>

        <div className="form-or">ou</div>
        <button className="form-social" onClick={() => { login('demo@doamais.com', 'demo'); navigate('/dashboard') }}>
          Entrar com Google
        </button>

        <div className="form-link">
          Não tem conta? <a>Cadastre-se grátis</a>
        </div>
      </div>
    </div>
  )
}
