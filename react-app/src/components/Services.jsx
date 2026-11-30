const services = [
  {
    number: '01',
    icon: '盾',
    title: 'Sécurité générale',
    description: 'Protection des personnes et des biens grâce à des agents qualifiés, spécialisés dans la surveillance, le contrôle d’accès et la prévention des risques.',
    points: ['Surveillance des sites', 'Contrôle des accès', 'Prévention des risques'],
  },
  {
    number: '02',
    icon: '✧',
    title: 'Nettoyage professionnel',
    description: 'Des prestations de nettoyage pour bureaux, maisons et espaces professionnels, afin de garantir hygiène, propreté et confort.',
    points: ['Entretien des locaux', 'Nettoyage des espaces', 'Hygiène et propreté'],
    image: 'https://res.cloudinary.com/dv4harxzo/image/upload/v1770195193/Screenshot_20260204-084617_Video_Player_slisdh.jpg',
  },
  {
    number: '03',
    icon: '♧',
    title: 'Sécurité incendie',
    description: 'Prévention des risques d’incendie, surveillance et intervention rapide conformément aux règles de sécurité incendie.',
    points: ['Prévention incendie', 'Surveillance', 'Sensibilisation aux risques'],
    image: 'https://res.cloudinary.com/dv4harxzo/image/upload/v1770198832/IMG-20260204-WA0002_uinfhi.jpg',
  },
]

export default function Services() {
  return (
    <section className="section services-section" id="services">
      <div className="container">
        <div className="services-heading">
          <div className="section-heading">
            <span className="section-kicker">NOTRE SAVOIR-FAIRE</span>
            <h2>Des services pensés<br /><em>pour vous protéger.</em></h2>
          </div>
          <p>Des solutions complémentaires, un même engagement : la qualité du service et votre tranquillité.</p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              {service.image ? (
                <img className="service-image" src={service.image} alt={service.title} loading="lazy" />
              ) : (
                <div className="service-visual security-visual">
                  <span className="service-symbol">{service.icon}</span>
                  <span className="visual-label">PROTECTION & VIGILANCE</span>
                </div>
              )}
              <div className="service-body">
                <span className="service-number">{service.number} / SERVICE</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul>{service.points.map((point) => <li key={point}>{point}</li>)}</ul>
                <a href="#contact" className="service-link">En savoir plus <span>↗</span></a>
              </div>
            </article>
          ))}
        </div>

        <div className="video-panel">
          <div className="video-copy">
            <span className="section-kicker">DÉCOUVREZ NOTRE UNIVERS</span>
            <h3>Découvrez SANOU SERVICES en vidéo.</h3>
            <p>Une présentation de nos activités et de notre engagement professionnel.</p>
          </div>
          <div className="video-frame">
            <iframe
              src="https://player.cloudinary.com/embed/?cloud_name=dv4harxzo&public_id=VID-20260203-WA0001_xivcui"
              title="Présentation vidéo de SANOU SERVICES"
              loading="lazy"
              allow="autoplay; fullscreen; encrypted-media"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  )
}
