export default function About() {
  return (
    <section className="section about-section" id="apropos">
      <div className="container">
        <div className="section-heading">
          <span className="section-kicker">QUI SOMMES-NOUS ?</span>
          <h2>Un partenaire de confiance<br /><em>pour votre tranquillité.</em></h2>
          <p>SANOU SERVICES (SSGN) accompagne entreprises et particuliers dans la sécurité, la propreté et la prévention des risques avec professionnalisme et rigueur.</p>
        </div>

        <div className="about-grid">
          <article className="about-card">
            <div className="about-icon">01</div>
            <div>
              <h3>Notre mission</h3>
              <p>Proposer des services fiables de sécurité, de propreté et de prévention des risques, adaptés aux besoins de nos clients.</p>
            </div>
          </article>
          <article className="about-card">
            <div className="about-icon">02</div>
            <div>
              <h3>Notre engagement</h3>
              <p>Mettre à disposition des agents formés, disciplinés et responsables pour contribuer à la protection des personnes, des biens et des locaux.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
