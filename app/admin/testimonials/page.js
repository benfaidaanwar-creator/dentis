export const dynamic = 'force-dynamic';

import AdminShell from '@/components/AdminShell';
import { deleteTestimonialAction, saveTestimonialAction } from '@/app/admin/actions';
import prisma from '@/lib/prisma';

export default async function AdminTestimonialsPage() {
  const items = await prisma.testimonial.findMany({ orderBy: [{ order: 'asc' }, { createdAt: 'desc' }] });

  return (
    <AdminShell title="Témoignages" description="Ajoutez des avis patients pour renforcer la confiance.">
      <section className="card section-stack">
        <h2>Ajouter un témoignage</h2>
        <form action={saveTestimonialAction} className="form admin-form-wide">
          <div className="form-grid four-cols">
            <label>Nom<input type="text" name="name" required /></label>
            <label>Rôle<input type="text" name="role" /></label>
            <label>Note<input type="number" name="rating" min="1" max="5" defaultValue="5" /></label>
            <label>Ordre<input type="number" name="order" defaultValue="0" /></label>
          </div>
          <label>Avis<textarea name="quote" rows="4" required /></label>
          <label className="checkbox-row"><input type="checkbox" name="published" defaultChecked /> Publié</label>
          <button type="submit" className="button button-primary">Ajouter</button>
        </form>
      </section>
      <section className="section-stack">
        {items.map((item) => (
          <article key={item.id} className="card admin-list-card">
            <div className="admin-list-head">
              <div>
                <h3>{item.name}</h3>
                <p className="muted">{item.role}</p>
              </div>
              <span className="badge">{item.rating}/5</span>
            </div>
            <p>{item.quote}</p>
            <details>
              <summary>Modifier ce témoignage</summary>
              <form action={saveTestimonialAction} className="form admin-form-wide top-space">
                <input type="hidden" name="id" value={item.id} />
                <div className="form-grid four-cols">
                  <label>Nom<input type="text" name="name" defaultValue={item.name} required /></label>
                  <label>Rôle<input type="text" name="role" defaultValue={item.role || ''} /></label>
                  <label>Note<input type="number" name="rating" min="1" max="5" defaultValue={item.rating} /></label>
                  <label>Ordre<input type="number" name="order" defaultValue={item.order} /></label>
                </div>
                <label>Avis<textarea name="quote" rows="4" defaultValue={item.quote} required /></label>
                <label className="checkbox-row"><input type="checkbox" name="published" defaultChecked={item.published} /> Publié</label>
                <button type="submit" className="button button-primary">Mettre à jour</button>
              </form>
            </details>
            <form action={deleteTestimonialAction} className="top-space">
              <input type="hidden" name="id" value={item.id} />
              <button type="submit" className="button button-danger">Supprimer</button>
            </form>
          </article>
        ))}
      </section>
    </AdminShell>
  );
}
