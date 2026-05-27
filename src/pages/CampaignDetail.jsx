import { useParams, useNavigate } from 'react-router-dom'
import { CAMPAIGNS } from '../data/campaigns'

export default function CampaignDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const c = CAMPAIGNS.find(x => x.id === id)

  if (!c) return (
    <div style={{ padding: '48px', textAlign: 'center' }}>
      <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
      <div style={{ fontFamily: 'Fraunces,serif', fontSize: '20px', color: 'var(--brand-dark)' }}>Campanha não encontrada</div>
      <button onClick={() => navigate('/campaigns')} style={{ marginTop: '20px', background: 'var(--brand-green)', border: 'none', borderRadius: '8px', padding: '10px 20px', fontFamily: 'DM Sans,sans-serif', fontSize: '14px', fontWeight: 500, cursor: 'pointer', color: 'var(--brand-dark)' }}>Voltar</button>
    </div>
  )

  return (
    <>
      {/* Hero */}
      <div style={{ background: c.bg, padding: '32px 28px 28px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-60px', right: '-60px', width: '260px', height: '260px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', pointerEvents: 'none' }} />

        <button
          onClick={() => navigate('/campaigns')}
          style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px', padding: '6px 14px', fontSize: '12px', color: 'rgba(255,255,255,0.8)', cursor: 'pointer', fontFamily: 'DM Sans,sans-serif', marginBottom: '20px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
        >
          ← Voltar
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ fontSize: '64px', lineHeight: 1 }}>{c.emoji}</div>
          <div>
            <div style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '1.5px', textTransform: 'uppercase', color: c.accent, marginBottom: '6px' }}>{c.tag}</div>
            <div style={{ fontFamily: 'Fraunces,serif', fontSize: '26px', fontWeight: 600, color: '#fff', lineHeight: 1.2, marginBottom: '4px' }}>{c.name}</div>
            <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>por {c.ong}</div>
          </div>
        </div>

        {/* Stats rápidos */}
        <div style={{ display: 'flex', gap: '0', marginTop: '24px', background: 'rgba(0,0,0,0.2)', borderRadius: '12px', overflow: 'hidden' }}>
          {[
            { val: c.raised, lbl: 'Arrecadado' },
            { val: c.goal,   lbl: 'Meta' },
            { val: c.donors.toLocaleString('pt-BR'), lbl: 'Doadores' },
            { val: `${c.daysLeft}d`, lbl: 'Restantes' },
          ].map((s, i) => (
            <div key={i} style={{ flex: 1, padding: '12px 8px', textAlign: 'center', borderRight: i < 3 ? '1px solid rgba(255,255,255,0.08)' : 'none' }}>
              <div style={{ fontFamily: 'Fraunces,serif', fontSize: '16px', fontWeight: 600, color: '#fff' }}>{s.val}</div>
              <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.5px', marginTop: '2px' }}>{s.lbl}</div>
            </div>
          ))}
        </div>

        {/* Barra de progresso */}
        <div style={{ marginTop: '16px' }}>
          <div style={{ height: '8px', background: 'rgba(255,255,255,0.15)', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${c.pct}%`, background: c.accent, borderRadius: '4px' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '6px', fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}>
            <span>{c.pct}% concluído</span>
            <span style={{ color: c.accent, fontWeight: 600 }}>{c.goal} meta</span>
          </div>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="content">

        {/* Sobre */}
        <div className="card" style={{ marginBottom: '16px' }}>
          <div className="section-title" style={{ marginBottom: '10px' }}>Sobre a campanha</div>
          <p style={{ fontSize: '14px', color: '#555', lineHeight: 1.7 }}>{c.desc}</p>
        </div>

        {/* Impactos */}
        <div className="card" style={{ marginBottom: '16px' }}>
          <div className="section-title" style={{ marginBottom: '12px' }}>Impacto gerado</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            {c.impacts.map((imp, i) => (
              <div key={i} style={{ background: 'var(--brand-lime)', borderRadius: '10px', padding: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '22px' }}>{imp.emoji}</span>
                <span style={{ fontSize: '12px', fontWeight: 500, color: 'var(--brand-dark)', lineHeight: 1.4 }}>{imp.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Atualizações */}
        <div className="card" style={{ marginBottom: '20px' }}>
          <div className="section-title" style={{ marginBottom: '12px' }}>Atualizações</div>
          {c.updates.map((u, i) => (
            <div key={i} style={{ display: 'flex', gap: '12px', paddingBottom: i < c.updates.length - 1 ? '12px' : 0, marginBottom: i < c.updates.length - 1 ? '12px' : 0, borderBottom: i < c.updates.length - 1 ? '0.5px solid rgba(0,0,0,0.06)' : 'none' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--brand-green)', flexShrink: 0, marginTop: '5px' }} />
              <div>
                <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--brand-green)', marginBottom: '3px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{u.date}</div>
                <div style={{ fontSize: '13px', color: '#555', lineHeight: 1.5 }}>{u.text}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Botão de apoiar */}
        <button
          style={{ width: '100%', padding: '14px', borderRadius: '12px', border: 'none', background: 'var(--brand-green)', color: 'var(--brand-dark)', fontFamily: 'DM Sans,sans-serif', fontSize: '15px', fontWeight: 600, cursor: 'pointer', marginBottom: '24px', transition: 'opacity .15s' }}
          onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
          onMouseLeave={e => e.currentTarget.style.opacity = '1'}
        >
          Apoiar esta campanha
        </button>

      </div>
    </>
  )
}
