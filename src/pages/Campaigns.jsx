import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CAMPAIGNS } from '../data/campaigns'

export default function Campaigns() {
  const navigate = useNavigate()
  const [idx, setIdx] = useState(0)
  const [dir, setDir] = useState(null)
  const [animating, setAnimating] = useState(false)

  function go(direction) {
    if (animating) return
    setDir(direction)
    setAnimating(true)
    setTimeout(() => {
      setIdx(i => (i + (direction === 'right' ? 1 : -1) + CAMPAIGNS.length) % CAMPAIGNS.length)
      setAnimating(false)
    }, 280)
  }

  const c = CAMPAIGNS[idx]

  return (
    <>
      <div className="hero" style={{ padding: '28px 32px' }}>
        <div className="hero-label">Campanhas e ONGs</div>
        <div className="hero-title">Escolha sua <em>causa</em></div>
        <div className="hero-sub" style={{ marginBottom: 0 }}>
          Parcerias ativas com empresas que transformam cada compra em impacto real.
        </div>
      </div>

      <div className="content">
        <div className="section-title">Parcerias em destaque</div>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '28px', overflowX: 'auto', paddingBottom: '4px' }}>
          {[
            { emoji: '🍔', name: "McDonald's", desc: '2% de cada combo' },
            { emoji: '🛒', name: 'Natura',      desc: 'R$5 por produto verde' },
            { emoji: '☕', name: 'Starbucks',   desc: 'R$2 por copo retornável' },
            { emoji: '🏪', name: 'iFood',       desc: '1% de cada pedido' },
          ].map((p) => (
            <div key={p.name} style={{ background: '#fff', borderRadius: '10px', padding: '10px 16px', border: '0.5px solid rgba(0,0,0,0.07)', display: 'flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap', flexShrink: 0 }}>
              <span style={{ fontSize: '18px' }}>{p.emoji}</span>
              <div>
                <div style={{ fontSize: '12px', fontWeight: 500, color: 'var(--brand-dark)' }}>{p.name}</div>
                <div style={{ fontSize: '10px', color: '#999' }}>{p.desc}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="section-title">Campanhas ativas</div>

        {/* Carrossel */}
        <div style={{ display: 'flex', marginLeft: '20px' }}>
        <div style={{ position: 'relative', borderRadius: '20px', overflow: 'hidden', background: c.bg, width: '100%', maxWidth: '480px', minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', transition: 'background 0.4s ease' }}>

          {/* Blob decorativo */}
          <div style={{ position: 'absolute', top: '-60px', right: '-60px', width: '260px', height: '260px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', bottom: '-40px', left: '-40px', width: '180px', height: '180px', borderRadius: '50%', background: 'rgba(255,255,255,0.04)', pointerEvents: 'none' }} />

          {/* Emoji central */}
          <div style={{
            position: 'absolute', top: '36px', left: '50%', transform: 'translateX(-50%)',
            fontSize: '80px', lineHeight: 1,
            opacity: animating ? 0 : 1,
            transform: animating
              ? `translateX(${dir === 'right' ? '-60px' : '60px'}) translateX(-50%) scale(0.8)`
              : 'translateX(-50%) scale(1)',
            transition: 'opacity 0.28s ease, transform 0.28s ease',
          }}>
            {c.emoji}
          </div>

          {/* Contador */}
          <div style={{ position: 'absolute', top: '20px', right: '20px', fontSize: '11px', color: 'rgba(255,255,255,0.4)', fontWeight: 500, letterSpacing: '1px' }}>
            {String(idx + 1).padStart(2, '0')} / {String(CAMPAIGNS.length).padStart(2, '0')}
          </div>

          {/* Conteúdo inferior */}
          <div style={{
            padding: '24px',
            opacity: animating ? 0 : 1,
            transform: animating
              ? `translateX(${dir === 'right' ? '-40px' : '40px'})`
              : 'translateX(0)',
            transition: 'opacity 0.28s ease, transform 0.28s ease',
          }}>
            <div style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '1.5px', textTransform: 'uppercase', color: c.accent, marginBottom: '6px' }}>{c.tag}</div>
            <div style={{ fontFamily: 'Fraunces,serif', fontSize: '26px', fontWeight: 600, color: '#fff', marginBottom: '16px', lineHeight: 1.2 }}>{c.name}</div>

            {/* Barra de progresso */}
            <div style={{ height: '6px', background: 'rgba(255,255,255,0.15)', borderRadius: '3px', overflow: 'hidden', marginBottom: '8px' }}>
              <div style={{ height: '100%', width: `${c.pct}%`, background: c.accent, borderRadius: '3px', transition: 'width 0.6s ease' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'rgba(255,255,255,0.6)', marginBottom: '20px' }}>
              <span>{c.raised} arrecadados</span>
              <span style={{ color: c.accent, fontWeight: 600 }}>{c.pct}%</span>
            </div>

            {/* Setas + botão */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              {['left', 'right'].map((d) => (
                <button
                  key={d}
                  onClick={() => go(d)}
                  style={{ width: '40px', height: '40px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#fff', backdropFilter: 'blur(8px)', transition: 'all .15s', flexShrink: 0 }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.2)' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)' }}
                >
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d={d === 'left' ? 'M11 13.5L6.5 9L11 4.5' : 'M7 4.5L11.5 9L7 13.5'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              ))}

              <button style={{ flex: 1, padding: '10px', borderRadius: '10px', border: 'none', background: c.accent, color: '#1a2e1e', fontFamily: 'DM Sans,sans-serif', fontSize: '13px', fontWeight: 600, cursor: 'pointer', transition: 'opacity .15s' }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                onClick={() => navigate(`/campaigns/${c.id}`)}
              >
                Ver campanha
              </button>

              {/* Dots */}
              <div style={{ display: 'flex', gap: '5px', flexShrink: 0 }}>
                {CAMPAIGNS.map((_, i) => (
                  <div
                    key={i}
                    onClick={() => { if (!animating) { setDir(i > idx ? 'right' : 'left'); setIdx(i) } }}
                    style={{ width: i === idx ? '18px' : '6px', height: '6px', borderRadius: '3px', background: i === idx ? c.accent : 'rgba(255,255,255,0.25)', cursor: 'pointer', transition: 'all 0.3s ease' }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>
    </>
  )
}
