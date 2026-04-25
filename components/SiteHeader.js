import Link from 'next/link';

export default function SiteHeader({ settings }) {
  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar-inner">
          <span>{settings.phone || 'Téléphone à renseigner'}</span>
          <span>{settings.email || 'Email à renseigner'}</span>
          <span>{settings.openingHours?.split('\n')[0] || 'Horaires à renseigner'}</span>
        </div>
      </div>
      <div className="container navbar">
        <Link href="/" className="brand">
          <span className="brand-mark">D</span>
          <div>
            <strong>{settings.clinicName}</strong>
            <small>{settings.tagline}</small>
          </div>
        </Link>
        <nav className="nav-links">
          <Link href="/">Accueil</Link>
          <Link href="/about">À propos</Link>
          <Link href="/services">Services</Link>
          <Link href="/team">Équipe</Link>
          <Link href="/gallery">Galerie</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <div className="nav-cta-wrap">
          <a href="#rendez-vous" className="button button-primary">Rendez-vous</a>
        </div>
      </div>
    </header>
  );
}
