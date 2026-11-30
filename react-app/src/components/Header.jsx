import { useState } from 'react'

const links = [
  ['Accueil', '#accueil'],
  ['À propos', '#apropos'],
  ['Services', '#services'],
  ['Recrutement', '#recrutement'],
  ['Contact', '#contact'],
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#accueil" aria-label="SANOU SERVICES, accueil">
          <span className="brand-mark">S</span>
          <span className="brand-name">SANOU <strong>SERVICES</strong><small>SÉCURITÉ · PROPRETÉ</small></span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span></span><span></span><span></span>
        </button>

        <nav className={open ? 'main-nav is-open' : 'main-nav'}>
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Nous contacter <span>↗</span></a>
        </nav>
      </div>
    </header>
  )
}
