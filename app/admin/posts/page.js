export const dynamic = 'force-dynamic';

import AdminShell from '@/components/AdminShell';
import { deletePostAction, savePostAction } from '@/app/admin/actions';
import prisma from '@/lib/prisma';

export default async function AdminPostsPage() {
  const posts = await prisma.post.findMany({ orderBy: [{ featured: 'desc' }, { createdAt: 'desc' }] });

  return (
    <AdminShell title="Blog" description="Publiez vos articles SEO depuis cet espace admin.">
      <section className="card section-stack">
        <h2>Ajouter un article</h2>
        <form action={savePostAction} className="form admin-form-wide">
          <div className="form-grid three-cols">
            <label>Titre<input type="text" name="title" required /></label>
            <label>Slug<input type="text" name="slug" /></label>
            <label>Image<input type="text" name="coverImage" placeholder="/placeholders/blog.svg" /></label>
          </div>
          <label>Résumé<textarea name="excerpt" rows="3" /></label>
          <label>Contenu<textarea name="content" rows="8" /></label>
          <div className="form-grid three-cols">
            <label className="checkbox-row"><input type="checkbox" name="featured" /> Article mis en avant</label>
            <label className="checkbox-row"><input type="checkbox" name="published" defaultChecked /> Publié</label>
          </div>
          <button type="submit" className="button button-primary">Publier</button>
        </form>
      </section>
      <section className="section-stack">
        {posts.map((post) => (
          <article key={post.id} className="card admin-list-card">
            <div className="admin-list-head">
              <div>
                <h3>{post.title}</h3>
                <p className="muted">/{post.slug}</p>
              </div>
              <div className="badge-row">
                {post.featured ? <span className="badge">Mis en avant</span> : null}
                <span className="badge">{post.published ? 'Publié' : 'Brouillon'}</span>
              </div>
            </div>
            <details>
              <summary>Modifier cet article</summary>
              <form action={savePostAction} className="form admin-form-wide top-space">
                <input type="hidden" name="id" value={post.id} />
                <div className="form-grid three-cols">
                  <label>Titre<input type="text" name="title" defaultValue={post.title} required /></label>
                  <label>Slug<input type="text" name="slug" defaultValue={post.slug} /></label>
                  <label>Image<input type="text" name="coverImage" defaultValue={post.coverImage || ''} /></label>
                </div>
                <label>Résumé<textarea name="excerpt" rows="3" defaultValue={post.excerpt || ''} /></label>
                <label>Contenu<textarea name="content" rows="8" defaultValue={post.content || ''} /></label>
                <div className="form-grid three-cols">
                  <label className="checkbox-row"><input type="checkbox" name="featured" defaultChecked={post.featured} /> Mis en avant</label>
                  <label className="checkbox-row"><input type="checkbox" name="published" defaultChecked={post.published} /> Publié</label>
                </div>
                <button type="submit" className="button button-primary">Mettre à jour</button>
              </form>
            </details>
            <form action={deletePostAction} className="top-space">
              <input type="hidden" name="id" value={post.id} />
              <button type="submit" className="button button-danger">Supprimer</button>
            </form>
          </article>
        ))}
      </section>
    </AdminShell>
  );
}
