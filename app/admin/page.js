export const dynamic = 'force-dynamic';

import Link from 'next/link';
import AdminShell from '@/components/AdminShell';
import { getAdminCounts, getSiteSettings } from '@/lib/data';

export default async function AdminDashboardPage() {
  const [counts, settings] = await Promise.all([getAdminCounts(), getSiteSettings()]);

  const cards = [
    { label: 'Services', value: counts.services, href: '/admin/services' },
    { label: 'Équipe', value: counts.doctors, href: '/admin/doctors' },
    { label: 'FAQ', value: counts.faqs, href: '/admin/faqs' },
    { label: 'Articles', value: counts.posts, href: '/admin/posts' },
    { label: 'Rendez-vous', value: counts.appointments, href: '/admin/appointments' },
    { label: 'Messages', value: counts.messages, href: '/admin/messages' }
  ];

  return (
    <AdminShell title="Dashboard" description={`Bienvenue dans l'espace de gestion de ${settings.clinicName}.`}>
      <div className="admin-card-grid">
        {cards.map((card) => (
          <Link key={card.label} href={card.href} className="admin-stat-card">
            <span>{card.label}</span>
            <strong>{card.value}</strong>
          </Link>
        ))}
      </div>
      <div className="admin-grid-two">
        <section className="card">
          <h2>Actions rapides</h2>
          <div className="quick-links">
            <Link href="/admin/settings" className="button button-secondary">Modifier les paramètres généraux</Link>
            <Link href="/admin/services" className="button button-secondary">Ajouter un service</Link>
            <Link href="/admin/posts" className="button button-secondary">Publier un article</Link>
          </div>
        </section>
        <section className="card">
          <h2>Conseil de mise en production</h2>
          <p>Ajoutez vos vraies coordonnées, remplacez les visuels de démonstration, puis déployez sur Vercel avec une base PostgreSQL liée au projet.</p>
        </section>
      </div>
    </AdminShell>
  );
}
