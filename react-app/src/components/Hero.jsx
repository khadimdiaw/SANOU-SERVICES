export default function Hero() {
  return (
    <section className="hero-section" id="accueil">
      <div className="hero-pattern"></div>
      <div className="container hero-content">
        <div className="hero-copy">
          <span className="eyebrow"><i></i> SÉCURITÉ · PRÉVENTION · PROPRETÉ</span>
          <h1>Votre sécurité,<br />notre <em>priorité.</em></h1>
          <p className="hero-description">
            SANOU SERVICES accompagne les entreprises et les particuliers
            avec des solutions professionnelles de sécurité générale,
            de sécurité incendie et de nettoyage.
          </p>
          <div className="hero-actions">
            <a className="button button-gold" href="#services">Découvrir nos services <span>→</span></a>
            <a className="button button-outline" href="#contact">Parlons de votre besoin</a>
          </div>
          <div className="hero-note">
            <span className="note-line"></span>
            <span>Un partenaire engagé à vos côtés</span>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="visual-orbit orbit-one"></div>
          <div className="visual-orbit orbit-two"></div>
          <div className="visual-shield">
            <svg viewBox="0 0 120 140" fill="none">
              <path d="M60 7 106 25v36c0 32-19 56-46 72C33 117 14 93 14 61V25L60 7Z" stroke="currentColor" strokeWidth="3"/>
              <path d="m38 68 15 15 31-34" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="visual-caption"><span></span> CONFIANCE & PROFESSIONNALISME</div>
          <div className="visual-number">SSGN <small>Depuis toujours, à vos côtés</small></div>
        </div>
      </div>
      <div className="hero-bottom"></div>
    </section>
  )
}
