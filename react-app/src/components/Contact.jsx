const contacts = [
  { icon: '☎', label: 'Téléphone', value: '33 854 40 33', href: 'tel:+221338544033' },
  { icon: '◉', label: 'WhatsApp', value: '+221 77 879 75 72', href: 'https://wa.me/221778797572' },
  { icon: '✉', label: 'E-mail', value: 'sanouservices@yahoo.com', href: 'mailto:sanouservices@yahoo.com' },
]

export default function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="contact-heading">
          <span className="section-kicker">ENTRONS EN CONTACT</span>
          <h2>Parlons de votre<br /><em>prochain projet.</em></h2>
          <p>Notre équipe est à votre écoute pour toute demande d'information ou de service.</p>
        </div>

        <div className="contact-grid">
          {contacts.map((item) => (
            <a className="contact-card" href={item.href} key={item.label}>
              <span className="contact-icon">{item.icon}</span>
              <span className="contact-label">{item.label}</span>
              <strong>{item.value}</strong>
              <span className="contact-arrow">↗</span>
            </a>
          ))}
        </div>

        <div className="contact-details">
          <div><span className="detail-label">NOTRE ADRESSE</span><strong>Thiaroye Azur – Cité SOCABEC</strong></div>
          <div><span className="detail-label">NOS HORAIRES</span><strong>Lundi – Vendredi · 08h – 16h30</strong></div>
        </div>
      </div>
    </section>
  )
}
