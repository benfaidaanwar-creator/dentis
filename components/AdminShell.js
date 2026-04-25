import Link from 'next/link';
import { logoutAction } from '@/app/admin/actions';

const navItems = [
  { href: '/admin', label: 'Dashboard' },
  { href: '/admin/settings', label: 'Paramètres' },
  { href: '/admin/services', label: 'Services' },
  { href: '/admin/doctors', label: 'Équipe' },
  { href: '/admin/faqs', label: 'FAQ' },
  { href: '/admin/gallery', label: 'Galerie' },
  { href: '/admin/testimonials', label: 'Témoignages' },
  { href: '/admin/posts', label: 'Blog' },
  { href: '/admin/appointments', label: 'Rendez-vous' },
  { href: '/admin/messages', label: 'Messages' }
];

export default function AdminShell({ title, description, children }) {
  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div>
          <div className="admin-brand">
            <span className="brand-mark">D</span>
            <div>
              <strong>Admin DEMTIS</strong>
              <small>Gestion du site</small>
            </div>
          </div>
          <nav className="admin-nav">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>{item.label}</Link>
            ))}
          </nav>
        </div>
        <form action={logoutAction}>
          <button type="submit" className="button button-secondary full-width">Déconnexion</button>
        </form>
      </aside>
      <main className="admin-main">
        <div className="admin-page-header">
          <div>
            <h1>{title}</h1>
            {description ? <p>{description}</p> : null}
          </div>
          <div className="admin-header-actions">
            <Link href="/" className="button button-ghost">Voir le site</Link>
          </div>
        </div>
        {children}
      </main>
    </div>
  );
}
