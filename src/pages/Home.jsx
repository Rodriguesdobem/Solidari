import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="landing">

      {/* ── Navbar ── */}
      <nav className="landing-nav">
        <div className="logo">Solidari</div>
        <div className="landing-nav-links">
          <a className="landing-nav-link" href="#como-funciona">Como funciona</a>
          <a className="landing-nav-link" href="#campanhas">Campanhas</a>
          <a className="landing-nav-link" href="#impacto">Impacto</a>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <Link to="/login" className="btn-outline" style={{ fontSize: '13px', padding: '7px 18px' }}>Entrar</Link>
          <Link to="/login" className="btn-primary" style={{ fontSize: '13px', padding: '7px 18px' }}>Começar grátis</Link>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="lp-hero">
        <div className="lp-hero-blob1" />
        <div className="lp-hero-blob2" />
        <div className="lp-hero-content">
          <div className="hero-label">Plataforma de doações com impacto real</div>
          <h1 className="lp-title">
            Doe com <em>propósito</em>,<br />impacte com <em>dados</em>
          </h1>
          <p className="lp-subtitle">
            Conectamos doadores a ONGs verificadas. Ganhe pontos, suba no ranking e acompanhe cada centavo transformando vidas.
          </p>
          <div className="lp-hero-ctas">
            <Link to="/login" className="btn-primary" style={{ fontSize: '15px', padding: '13px 32px' }}>Criar conta grátis</Link>
            <a href="#como-funciona" className="btn-outline" style={{ fontSize: '15px', padding: '13px 32px' }}>Ver como funciona</a>
          </div>
          <div className="lp-hero-stats">
            <div className="lp-hero-stat"><span>R$4,2M</span><small>Arrecadados</small></div>
            <div className="lp-stat-divider" />
            <div className="lp-hero-stat"><span>18.400</span><small>Doadores ativos</small></div>
            <div className="lp-stat-divider" />
            <div className="lp-hero-stat"><span>320</span><small>ONGs parceiras</small></div>
          </div>
        </div>

        {/* mini dashboard flutuante */}
        <div className="lp-hero-card">
          <div style={{ fontSize: '11px', fontWeight: 500, color: 'var(--brand-green)', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '14px' }}>Seu impacto este mês</div>
          {[
            { emoji: '🌱', label: '14 árvores plantadas', sub: 'Oceano Limpo 2026' },
            { emoji: '📚', label: '38 livros distribuídos', sub: 'Livros para Todos' },
            { emoji: '🍽️', label: '200 refeições servidas', sub: 'Mesa Cheia Brasil' },
          ].map((i) => (
            <div key={i.label} className="lp-impact-row">
              <div className="lp-impact-icon">{i.emoji}</div>
              <div>
                <div style={{ fontSize: '13px', fontWeight: 500, color: 'var(--brand-dark)' }}>{i.label}</div>
                <div style={{ fontSize: '11px', color: '#888' }}>{i.sub}</div>
              </div>
            </div>
          ))}
          <div className="lp-level-bar-wrap">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ fontSize: '12px', fontWeight: 500, color: 'var(--brand-dark)' }}>🛡️ Guardião Verde</span>
              <span style={{ fontSize: '11px', color: '#888' }}>2180 / 2500 pts</span>
            </div>
            <div className="level-bar"><div className="level-fill" /></div>
          </div>
        </div>
      </section>

      {/* ── Como funciona ── */}
      <section className="lp-section" id="como-funciona">
        <div className="lp-section-label">Simples assim</div>
        <h2 className="lp-section-title">Como o Solidari funciona</h2>
        <div className="lp-steps">
          {[
            { n: '01', emoji: '✍️', title: 'Crie sua conta', desc: 'Cadastro gratuito em menos de 1 minuto. Sem burocracia.' },
            { n: '02', emoji: '💚', title: 'Escolha sua causa', desc: 'Mais de 320 ONGs verificadas em diversas categorias.' },
            { n: '03', emoji: '🏆', title: 'Doe e ganhe pontos', desc: 'Cada doação gera pontos, sobe seu nível e desbloqueia conquistas.' },
            { n: '04', emoji: '📊', title: 'Acompanhe o impacto', desc: 'Veja em tempo real o que suas doações realizaram no mundo real.' },
          ].map((s) => (
            <div key={s.n} className="lp-step-card">
              <div className="lp-step-num">{s.n}</div>
              <div className="lp-step-emoji">{s.emoji}</div>
              <div className="lp-step-title">{s.title}</div>
              <div className="lp-step-desc">{s.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Campanhas em destaque ── */}
      <section className="lp-section lp-section-lime" id="campanhas">
        <div className="lp-section-label">Causas ativas</div>
        <h2 className="lp-section-title">Campanhas em destaque</h2>
        <div className="lp-campaigns">
          {[
            { emoji: '🌊', tag: 'Meio ambiente', name: 'Oceano Limpo 2026', pct: 73, raised: 'R$146k', bg: '#d4f5e2' },
            { emoji: '📚', tag: 'Educação', name: 'Escola para Todos', pct: 51, raised: 'R$51k', bg: '#dceeff' },
            { emoji: '🍽️', tag: 'Fome zero', name: 'Mesa Cheia Brasil', pct: 88, raised: 'R$264k', bg: '#fde8df' },
            { emoji: '🐾', tag: 'Animal', name: 'Adote um Amigo', pct: 39, raised: 'R$39k', bg: '#d4f5e2' },
          ].map((c) => (
            <div key={c.name} className="campaign-card">
              <div className="campaign-header" style={{ background: c.bg }}>{c.emoji}</div>
              <div className="campaign-body">
                <div className="campaign-tag">{c.tag}</div>
                <div className="campaign-name">{c.name}</div>
                <div className="campaign-progress">
                  <div className="campaign-fill" style={{ width: `${c.pct}%` }} />
                </div>
                <div className="campaign-meta">
                  <span>{c.raised} arrecadados</span>
                  <span>{c.pct}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '32px' }}>
          <Link to="/login" className="btn-primary" style={{ fontSize: '14px', padding: '11px 28px' }}>Ver todas as campanhas</Link>
        </div>
      </section>

      {/* ── Impacto / features ── */}
      <section className="lp-section" id="impacto">
        <div className="lp-section-label">Por que o Solidari</div>
        <h2 className="lp-section-title">Tudo que você precisa para doar bem</h2>
        <div className="lp-features">
          {[
            { emoji: '🏆', title: 'Gamificação com propósito', desc: 'Suba de nível, desbloqueie conquistas e dispute o ranking enquanto muda vidas.' },
            { emoji: '🏪', title: 'Parcerias que multiplicam', desc: 'Cada compra em empresas parceiras vira doação automática para a causa que você escolher.' },
            { emoji: '📊', title: 'Transparência total', desc: 'Veja em tempo real o impacto de cada centavo: árvores plantadas, refeições servidas e mais.' },
            { emoji: '💚', title: 'ONGs verificadas', desc: 'Todas as organizações passam por verificação rigorosa. Sua doação sempre chega ao destino certo.' },
            { emoji: '🔔', title: 'Notificações de impacto', desc: 'Receba atualizações diretas das ONGs que você apoia com fotos e resultados reais.' },
            { emoji: '🤝', title: 'Doe em grupo', desc: 'Crie times com amigos, família ou empresa e multipliquem o impacto juntos.' },
          ].map((f) => (
            <div key={f.title} className="lp-feature-card">
              <div className="lp-feature-icon">{f.emoji}</div>
              <div className="lp-feature-title">{f.title}</div>
              <div className="lp-feature-desc">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA final ── */}
      <section className="lp-cta">
        <div className="lp-cta-blob1" />
        <div className="lp-cta-blob2" />
        <div style={{ position: 'relative' }}>
          <div className="hero-label" style={{ marginBottom: '14px' }}>Comece hoje, é grátis</div>
          <h2 className="lp-cta-title">Pronto para fazer a diferença?</h2>
          <p className="lp-cta-sub">Junte-se a mais de 18 mil doadores que já transformaram o Brasil.</p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '28px' }}>
            <Link to="/login" className="btn-primary" style={{ fontSize: '15px', padding: '13px 32px' }}>Criar conta grátis</Link>
            <Link to="/login" className="btn-outline" style={{ fontSize: '15px', padding: '13px 32px' }}>Entrar na plataforma</Link>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="lp-footer">
        <div className="logo" style={{ fontSize: '17px' }}>Solidari</div>
        <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)' }}>© 2026 Solidari · Todos os direitos reservados</div>
      </footer>

    </div>
  )
}
