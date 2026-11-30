export default function Recruitment() {
  return (
    <section className="recruitment-section" id="recrutement">
      <div className="container recruitment-inner">
        <div>
          <span className="section-kicker light-kicker">REJOIGNEZ-NOUS</span>
          <h2>Construisons ensemble<br /><em>un environnement plus sûr.</em></h2>
          <p>Nous accueillons les candidatures pour renforcer nos équipes.</p>
        </div>
        <div className="recruitment-card">
          <span className="recruitment-label">PROFILS RECHERCHÉS</span>
          <div className="job-item"><span>01</span><strong>Agents de sécurité</strong></div>
          <div className="job-item"><span>02</span><strong>Femmes de ménage</strong></div>
          <div className="application-note">
            <strong>Modalité de candidature</strong>
            <p>Dépôt physique des dossiers au siège de SANOU SERVICES.</p>
          </div>
          <a className="button button-gold" href="#contact">Nous contacter <span>→</span></a>
        </div>
      </div>
    </section>
  )
}
