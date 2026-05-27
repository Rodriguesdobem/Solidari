export default function Profile() {
  return (
    <>
      <div className="profile-hero">
        <div className="profile-avatar">MF</div>
        <div>
          <div className="profile-name">Marina Figueiredo</div>
          <div className="profile-level">🛡️ Guardião Verde — Nível 7</div>
          <div className="profile-since">Doadora desde março de 2024</div>
        </div>
      </div>

      <div className="profile-stats">
        <div className="profile-stat">
          <div className="profile-stat-val">R$1.840</div>
          <div className="profile-stat-lbl">Doado</div>
        </div>
        <div className="profile-stat">
          <div className="profile-stat-val">2.180</div>
          <div className="profile-stat-lbl">Pontos</div>
        </div>
        <div className="profile-stat">
          <div className="profile-stat-val">12</div>
          <div className="profile-stat-lbl">ONGs</div>
        </div>
      </div>

      <div className="impact-section">
        <div className="section-title" style={{ marginBottom: '12px' }}>
          Impacto gerado
        </div>

        <div className="impact-item">
          <div className="impact-icon">🌱</div>
          <div>
            <div className="impact-label">14 árvores plantadas</div>
            <div className="impact-val">
              via Oceano Limpo + Água Limpa Brasil
            </div>
          </div>
        </div>

        <div className="impact-item">
          <div className="impact-icon">📚</div>
          <div>
            <div className="impact-label">38 livros distribuídos</div>
            <div className="impact-val">via Livros para Todos</div>
          </div>
        </div>

        <div className="impact-item">
          <div className="impact-icon">🍽️</div>
          <div>
            <div className="impact-label">200 refeições servidas</div>
            <div className="impact-val">via Mesa Cheia Brasil</div>
          </div>
        </div>

        <div className="impact-item">
          <div className="impact-icon">🐾</div>
          <div>
            <div className="impact-label">3 animais adotados</div>
            <div className="impact-val">via Instituto Patas Livres</div>
          </div>
        </div>
      </div>
    </>
  )
}

