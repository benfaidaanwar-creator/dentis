export const dynamic = 'force-dynamic';

import AdminShell from '@/components/AdminShell';
import { deleteGalleryAction, saveGalleryAction } from '@/app/admin/actions';
import prisma from '@/lib/prisma';

export default async function AdminGalleryPage() {
  const items = await prisma.galleryItem.findMany({ orderBy: [{ order: 'asc' }, { createdAt: 'desc' }] });

  return (
    <AdminShell title="Galerie" description="Gérez les visuels du site. Vous pouvez coller des URLs ou utiliser vos futurs liens de stockage.">
      <section className="card section-stack">
        <h2>Ajouter une image</h2>
        <form action={saveGalleryAction} className="form admin-form-wide">
          <div className="form-grid four-cols">
            <label>Titre<input type="text" name="title" required /></label>
            <label>URL image<input type="text" name="imageUrl" required /></label>
            <label>Catégorie<input type="text" name="category" /></label>
            <label>Ordre<input type="number" name="order" defaultValue="0" /></label>
          </div>
          <div className="form-grid two-cols">
            <label>Texte alternatif<input type="text" name="altText" /></label>
            <label className="checkbox-row"><input type="checkbox" name="published" defaultChecked /> Publié</label>
          </div>
          <button type="submit" className="button button-primary">Ajouter</button>
        </form>
      </section>
      <section className="section-stack">
        {items.map((item) => (
          <article key={item.id} className="card admin-list-card">
            <div className="admin-list-head">
              <div>
                <h3>{item.title}</h3>
                <p className="muted">{item.category}</p>
              </div>
              <span className="badge">{item.published ? 'Publié' : 'Brouillon'}</span>
            </div>
            <img src={item.imageUrl} alt={item.altText || item.title} className="admin-thumb" />
            <details>
              <summary>Modifier cette image</summary>
              <form action={saveGalleryAction} className="form admin-form-wide top-space">
                <input type="hidden" name="id" value={item.id} />
                <div className="form-grid four-cols">
                  <label>Titre<input type="text" name="title" defaultValue={item.title} required /></label>
                  <label>URL image<input type="text" name="imageUrl" defaultValue={item.imageUrl} required /></label>
                  <label>Catégorie<input type="text" name="category" defaultValue={item.category || ''} /></label>
                  <label>Ordre<input type="number" name="order" defaultValue={item.order} /></label>
                </div>
                <div className="form-grid two-cols">
                  <label>Texte alternatif<input type="text" name="altText" defaultValue={item.altText || ''} /></label>
                  <label className="checkbox-row"><input type="checkbox" name="published" defaultChecked={item.published} /> Publié</label>
                </div>
                <button type="submit" className="button button-primary">Mettre à jour</button>
              </form>
            </details>
            <form action={deleteGalleryAction} className="top-space">
              <input type="hidden" name="id" value={item.id} />
              <button type="submit" className="button button-danger">Supprimer</button>
            </form>
          </article>
        ))}
      </section>
    </AdminShell>
  );
}
