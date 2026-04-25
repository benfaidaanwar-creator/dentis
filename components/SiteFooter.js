import Link from 'next/link';

export default function SiteFooter({ settings }) {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="brand footer-brand">
            <span className="brand-mark">D</span>
            <div>
              <strong>{settings.clinicName}</strong>
              <small>{settings.tagline}</small>
            </div>
          </div>
          <p className="footer-copy">Clinique dentaire premium pensée pour rassurer, informer et convertir les visiteurs en rendez-vous.</p>
        </div>
        <div>
          <h4>Navigation</h4>
          <ul className="footer-list">
            <li><Link href="/">Accueil</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/team">Équipe</Link></li>
            <li><Link href="/blog">Blog</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul className="footer-list">
            <li>{settings.phone || 'Téléphone à renseigner'}</li>
            <li>{settings.email || 'Email à renseigner'}</li>
            <li>{settings.address || 'Adresse à renseigner'}</li>
          </ul>
        </div>
        <div>
          <h4>Horaires</h4>
          <pre className="footer-hours">{settings.openingHours || 'Horaires à renseigner'}</pre>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} {settings.clinicName}. Tous droits réservés.</p>
      </div>
    </footer>
  );
}
