import AdminLoginForm from '@/components/AdminLoginForm';
import { hasDatabase } from '@/lib/data';

export default function AdminLoginPage() {
  return (
    <section className="auth-page">
      <div className="container auth-wrapper">
        <AdminLoginForm />
        <div className="card auth-side-card">
          <h2>Back-office graphique</h2>
          <p>Cette version utilise une vraie stack JavaScript adaptée à Vercel : Next.js côté site et côté admin, avec stockage persistant dans une base PostgreSQL.</p>
          <ul className="check-list">
            <li>Gestion des paramètres globaux</li>
            <li>Gestion des services, équipe, FAQ, galerie et blog</li>
            <li>Suivi des rendez-vous et messages</li>
          </ul>
          {!hasDatabase ? (
            <p className="form-error">La base de données n'est pas encore configurée. Ajoutez DATABASE_URL, DIRECT_URL et SESSION_SECRET avant de tester l'admin.</p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
