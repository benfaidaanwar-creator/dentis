export const dynamic = 'force-dynamic';

import AdminShell from '@/components/AdminShell';
import { deleteServiceAction, saveServiceAction } from '@/app/admin/actions';
import prisma from '@/lib/prisma';

export default async function AdminServicesPage() {
  const services = await prisma.service.findMany({ orderBy: [{ order: 'asc' }, { createdAt: 'desc' }] });

  return (
    <AdminShell title="Services" description="Créez, modifiez et supprimez les pages services de votre site.">
      <section className="card section-stack">
        <h2>Ajouter un service</h2>
        <form action={saveServiceAction} className="form admin-form-wide">
          <div className="form-grid three-cols">
            <label>Titre<input type="text" name="title" required /></label>
            <label>Slug<input type="text" name="slug" placeholder="auto à partir du titre" /></label>
            <label>Ordre<input type="number" name="order" defaultValue="0" /></label>
          </div>
          <label>Résumé<textarea name="excerpt" rows="3" /></label>
          <label>Description complète<textarea name="content" rows="6" /></label>
          <div className="form-grid three-cols">
            <label>Bénéfices (1 par ligne)<textarea name="benefits" rows="5" /></label>
            <label>Indications (1 par ligne)<textarea name="indications" rows="5" /></label>
            <label>Étapes (1 par ligne)<textarea name="steps" rows="5" /></label>
          </div>
          <label>FAQ du service (Question | Réponse par ligne)<textarea name="faqs" rows="5" /></label>
          <div className="form-grid three-cols">
            <label>Image<input type="text" name="heroImage" placeholder="/placeholders/service.svg" /></label>
            <label>Icône<input type="text" name="icon" placeholder="sparkles" /></label>
            <label className="checkbox-row"><input type="checkbox" name="published" defaultChecked /> Publié</label>
          </div>
          <button type="submit" className="button button-primary">Ajouter le service</button>
        </form>
      </section>

      <section className="section-stack">
        {services.map((service) => (
          <article key={service.id} className="card admin-list-card">
            <div className="admin-list-head">
              <div>
                <h3>{service.title}</h3>
                <p className="muted">/{service.slug}</p>
              </div>
              <span className="badge">{service.published ? 'Publié' : 'Brouillon'}</span>
            </div>
            <details>
              <summary>Modifier ce service</summary>
              <form action={saveServiceAction} className="form admin-form-wide top-space">
                <input type="hidden" name="id" value={service.id} />
                <div className="form-grid three-cols">
                  <label>Titre<input type="text" name="title" defaultValue={service.title} required /></label>
                  <label>Slug<input type="text" name="slug" defaultValue={service.slug} /></label>
                  <label>Ordre<input type="number" name="order" defaultValue={service.order} /></label>
                </div>
                <label>Résumé<textarea name="excerpt" rows="3" defaultValue={service.excerpt || ''} /></label>
                <label>Description complète<textarea name="content" rows="6" defaultValue={service.content || ''} /></label>
                <div className="form-grid three-cols">
                  <label>Bénéfices<textarea name="benefits" rows="5" defaultValue={service.benefits || ''} /></label>
                  <label>Indications<textarea name="indications" rows="5" defaultValue={service.indications || ''} /></label>
                  <label>Étapes<textarea name="steps" rows="5" defaultValue={service.steps || ''} /></label>
                </div>
                <label>FAQ<textarea name="faqs" rows="5" defaultValue={service.faqs || ''} /></label>
                <div className="form-grid three-cols">
                  <label>Image<input type="text" name="heroImage" defaultValue={service.heroImage || ''} /></label>
                  <label>Icône<input type="text" name="icon" defaultValue={service.icon || ''} /></label>
                  <label className="checkbox-row"><input type="checkbox" name="published" defaultChecked={service.published} /> Publié</label>
                </div>
                <button type="submit" className="button button-primary">Mettre à jour</button>
              </form>
            </details>
            <form action={deleteServiceAction} className="top-space">
              <input type="hidden" name="id" value={service.id} />
              <button type="submit" className="button button-danger">Supprimer</button>
            </form>
          </article>
        ))}
      </section>
    </AdminShell>
  );
}
