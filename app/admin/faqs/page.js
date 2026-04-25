export const dynamic = 'force-dynamic';

import AdminShell from '@/components/AdminShell';
import { deleteFaqAction, saveFaqAction } from '@/app/admin/actions';
import prisma from '@/lib/prisma';

export default async function AdminFaqPage() {
  const faqs = await prisma.faqItem.findMany({ orderBy: [{ order: 'asc' }, { createdAt: 'desc' }] });

  return (
    <AdminShell title="FAQ" description="Ajoutez des réponses claires aux questions fréquentes des patients.">
      <section className="card section-stack">
        <h2>Ajouter une question</h2>
        <form action={saveFaqAction} className="form admin-form-wide">
          <div className="form-grid three-cols">
            <label>Question<input type="text" name="question" required /></label>
            <label>Ordre<input type="number" name="order" defaultValue="0" /></label>
            <label className="checkbox-row"><input type="checkbox" name="published" defaultChecked /> Publié</label>
          </div>
          <label>Réponse<textarea name="answer" rows="5" required /></label>
          <button type="submit" className="button button-primary">Ajouter</button>
        </form>
      </section>
      <section className="section-stack">
        {faqs.map((item) => (
          <article key={item.id} className="card admin-list-card">
            <div className="admin-list-head">
              <h3>{item.question}</h3>
              <span className="badge">{item.published ? 'Publié' : 'Brouillon'}</span>
            </div>
            <details>
              <summary>Modifier la FAQ</summary>
              <form action={saveFaqAction} className="form admin-form-wide top-space">
                <input type="hidden" name="id" value={item.id} />
                <div className="form-grid three-cols">
                  <label>Question<input type="text" name="question" defaultValue={item.question} required /></label>
                  <label>Ordre<input type="number" name="order" defaultValue={item.order} /></label>
                  <label className="checkbox-row"><input type="checkbox" name="published" defaultChecked={item.published} /> Publié</label>
                </div>
                <label>Réponse<textarea name="answer" rows="5" defaultValue={item.answer} required /></label>
                <button type="submit" className="button button-primary">Mettre à jour</button>
              </form>
            </details>
            <form action={deleteFaqAction} className="top-space">
              <input type="hidden" name="id" value={item.id} />
              <button type="submit" className="button button-danger">Supprimer</button>
            </form>
          </article>
        ))}
      </section>
    </AdminShell>
  );
}
