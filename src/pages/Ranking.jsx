export default function Ranking() {
  return (
    <>
      <div className="hero" style={{ padding: '28px 32px' }}>
        <div className="hero-label">Ranking geral</div>
        <div className="hero-title">
          Competição <em>saudável</em>
        </div>
        <div className="hero-sub" style={{ marginBottom: '0' }}>
          Top doadores do mês de maio 2026. Você está em #23.
        </div>
      </div>
      <div className="content">
        <div
          className="tab-bar"
          style={{
            borderRadius: '0',
            margin: '-24px -24px 20px -24px',
            width: 'calc(100% + 48px)',
          }}
        >
          <button className="tab active">Mensal</button>
          <button className="tab">Geral</button>
          <button className="tab">Empresas</button>
          <button className="tab">Amigos</button>
        </div>

        <div
          className="card"
          style={{
            marginBottom: '16px',
            background:
              'linear-gradient(135deg,rgba(125,222,146,0.08),rgba(48,131,220,0.05))',
          }}
        >
          <div
            style={{
              fontSize: '11px',
              fontWeight: '500',
              color: '#666',
              textTransform: 'uppercase',
              letterSpacing: '0.8px',
              marginBottom: '14px',
            }}
          >
            Top doadores — maio 2026
          </div>

          <div className="ranking-row">
            <span className="rank-num gold">1</span>
            <div className="rank-avatar" style={{ background: '#e8a000' }}>
              RC
            </div>
            <div className="rank-info">
              <div className="rank-name">Ricardo Costa</div>
              <div className="rank-badge">🏆 Embaixador Ouro</div>
            </div>
            <div className="rank-score">
              <div className="rank-pts">4.820</div>
              <div className="rank-label">pontos</div>
            </div>
          </div>

          <div className="ranking-row">
            <span className="rank-num silver">2</span>
            <div className="rank-avatar" style={{ background: '#666' }}>
              AF
            </div>
            <div className="rank-info">
              <div className="rank-name">Ana Ferreira</div>
              <div className="rank-badge">💎 Embaixador</div>
            </div>
            <div className="rank-score">
              <div className="rank-pts">4.210</div>
              <div className="rank-label">pontos</div>
            </div>
          </div>

          <div className="ranking-row">
            <span className="rank-num bronze">3</span>
            <div className="rank-avatar" style={{ background: '#c07a50' }}>
              BS
            </div>
            <div className="rank-info">
              <div className="rank-name">Bruno Souza</div>
              <div className="rank-badge">⚡ Guardião Plus</div>
            </div>
            <div className="rank-score">
              <div className="rank-pts">3.760</div>
              <div className="rank-label">pontos</div>
            </div>
          </div>

          <div className="ranking-row">
            <span className="rank-num other">4</span>
            <div className="rank-avatar" style={{ background: '#3083DC' }}>
              LP
            </div>
            <div className="rank-info">
              <div className="rank-name">Letícia Pinto</div>
              <div className="rank-badge">🛡️ Guardião Verde</div>
            </div>
            <div className="rank-score">
              <div className="rank-pts">3.200</div>
              <div className="rank-label">pontos</div>
            </div>
          </div>

          <div className="ranking-row">
            <span className="rank-num other">5</span>
            <div
              className="rank-avatar"
              style={{ background: '#7DDE92', color: '#1a2e1e' }}
            >
              MT
            </div>
            <div className="rank-info">
              <div className="rank-name">Marcos Teixeira</div>
              <div className="rank-badge">🌱 Guardião Verde</div>
            </div>
            <div className="rank-score">
              <div className="rank-pts">2.990</div>
              <div className="rank-label">pontos</div>
            </div>
          </div>
        </div>

        <div
          className="card"
          style={{ background: 'rgba(48,131,220,0.04)', borderColor: 'rgba(48,131,220,0.15)' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span
              style={{
                fontFamily: 'Fraunces,serif',
                fontSize: '22px',
                fontWeight: '600',
                color: '#aaa',
              }}
            >
              #23
            </span>
            <div className="rank-avatar" style={{ background: 'var(--brand-blue)' }}>
              MF
            </div>
            <div style={{ flex: '1' }}>
              <div style={{ fontSize: '14px', fontWeight: '500', color: 'var(--brand-dark)' }}>
                Marina Figueiredo <span style={{ fontSize: '11px', color: '#666', fontWeight: '400' }}>(você)</span>
              </div>
              <div style={{ fontSize: '12px', color: '#666' }}>🛡️ Guardião Verde</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div
                style={{
                  fontFamily: 'Fraunces,serif',
                  fontSize: '18px',
                  fontWeight: '600',
                  color: 'var(--brand-blue)',
                }}
              >
                2.180
              </div>
              <div
                style={{
                  fontSize: '10px',
                  color: '#aaa',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                }}
              >
                pontos
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

