export default function Dashboard() {
  return (
   <>
      <div className="hero">
        <div className="hero-label">Bem-vindo de volta</div>
        <div className="hero-title">
          Seu impacto <em>importa</em>,<br />Marina.
        </div>
        <div className="hero-sub">
          Você está no nível Guardião Verde. Mais 320 pts para desbloquear Embaixador.
        </div>
        <div className="hero-ctas">
          <button className="btn-primary">Fazer nova doação</button>
          <button className="btn-outline">Ver campanhas</button>
        </div>
        <div className="hero-stats">
          <div className="hero-stat">
            <span>R$1.840</span>
            <small>Total doado</small>
          </div>
          <div className="hero-stat">
            <span>2.180</span>
            <small>Pontos</small>
          </div>
          <div className="hero-stat">
            <span>12</span>
            <small>ONGs apoiadas</small>
          </div>
        </div>
      </div>

      <div className="content">
        <div className="cards-grid">
          <div className="stat-card">
            <div className="stat-label">Este mês</div>
            <div className="stat-val">R$240</div>
            <div className="stat-change">↑ 18% vs mês anterior</div>
          </div>
          <div className="stat-card blue">
            <div className="stat-label">Sequência</div>
            <div className="stat-val">7 meses</div>
            <div className="stat-change" style={{ color: 'var(--brand-blue)' }}>
              🔥 Recorde pessoal!
            </div>
          </div>
          <div className="stat-card lime">
            <div className="stat-label">Posição ranking</div>
            <div className="stat-val">#23</div>
            <div className="stat-change" style={{ color: '#6a9e00' }}>
              ↑ 4 posições
            </div>
          </div>
        </div>

        <div className="two-col">
          <div className="card">
            <div className="section-title" style={{ marginBottom: '12px' }}>
              Histórico recente
            </div>

            <div className="donation-row">
              <div className="ong-dot" style={{ background: '#E1F5EE' }}>
                <span>🌱</span>
              </div>
              <div className="donation-info">
                <div className="donation-name">APAE São Paulo</div>
                <div className="donation-date">15 mai 2026</div>
              </div>
              <div className="donation-val">R$80</div>
            </div>

            <div className="donation-row">
              <div className="ong-dot" style={{ background: '#E6F1FB' }}>
                <span>🐾</span>
              </div>
              <div className="donation-info">
                <div className="donation-name">Instituto Patas Livres</div>
                <div className="donation-date">02 mai 2026</div>
              </div>
              <div className="donation-val">R$50</div>
            </div>

            <div className="donation-row">
              <div className="ong-dot" style={{ background: '#FAEEDA' }}>
                <span>📚</span>
              </div>
              <div className="donation-info">
                <div className="donation-name">Livros para Todos</div>
                <div className="donation-date">28 abr 2026</div>
              </div>
              <div className="donation-val">R$110</div>
            </div>

            <div className="donation-row">
              <div className="ong-dot" style={{ background: '#FAECE7' }}>
                <span>💧</span>
              </div>
              <div className="donation-info">
                <div className="donation-name">Água Limpa Brasil</div>
                <div className="donation-date">10 abr 2026</div>
              </div>
              <div className="donation-val">R$60</div>
            </div>
          </div>

          <div className="card">
            <div className="section-title" style={{ marginBottom: '0' }}>
              Gamificação
            </div>

            <div className="level-bar-wrap" style={{ marginTop: '12px' }}>
              <div className="level-header">
                <div className="level-name">🛡️ Guardião Verde</div>
                <div className="level-pts">2180 / 2500 pts</div>
              </div>
              <div className="level-bar">
                <div className="level-fill"></div>
              </div>
            </div>

            <div style={{ fontSize: '12px', color: '#666', marginBottom: '8px' }}>
              Conquistas desbloqueadas:
            </div>

            <div className="badge-row">
              <div className="badge">🔥 7 meses seguidos</div>
              <div className="badge">💚 Primeira doação</div>
              <div className="badge">⭐ Top 25</div>
              <div className="badge">🎯 Meta do mês</div>
            </div>
          </div>
        </div>
      </div>

    </>
  )
}









