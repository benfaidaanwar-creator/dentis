export const dynamic = 'force-dynamic';

import AdminShell from '@/components/AdminShell';
import { deleteDoctorAction, saveDoctorAction } from '@/app/admin/actions';
import prisma from '@/lib/prisma';

export default async function AdminDoctorsPage() {
  const doctors = await prisma.doctor.findMany({ orderBy: [{ order: 'asc' }, { createdAt: 'desc' }] });

  return (
    <AdminShell title="Équipe / Docteurs" description="Gérez les praticiens affichés sur le site.">
      <section className="card section-stack">
        <h2>Ajouter un praticien</h2>
        <form action={saveDoctorAction} className="form admin-form-wide">
          <div className="form-grid four-cols">
            <label>Nom complet<input type="text" name="fullName" required /></label>
            <label>Slug<input type="text" name="slug" /></label>
            <label>Spécialité<input type="text" name="specialty" /></label>
            <label>Années d'expérience<input type="number" name="yearsExperience" /></label>
          </div>
          <label>Bio<textarea name="bio" rows="5" /></label>
          <div className="form-grid three-cols">
            <label>Photo<input type="text" name="photo" placeholder="/placeholders/doctor.svg" /></label>
            <label>Ordre<input type="number" name="order" defaultValue="0" /></label>
            <label className="checkbox-row"><input type="checkbox" name="published" defaultChecked /> Publié</label>
          </div>
          <button type="submit" className="button button-primary">Ajouter</button>
        </form>
      </section>
      <section className="section-stack">
        {doctors.map((doctor) => (
          <article key={doctor.id} className="card admin-list-card">
            <div className="admin-list-head">
              <div>
                <h3>{doctor.fullName}</h3>
                <p className="muted">{doctor.specialty}</p>
              </div>
              <span className="badge">{doctor.published ? 'Publié' : 'Brouillon'}</span>
            </div>
            <details>
              <summary>Modifier ce profil</summary>
              <form action={saveDoctorAction} className="form admin-form-wide top-space">
                <input type="hidden" name="id" value={doctor.id} />
                <div className="form-grid four-cols">
                  <label>Nom complet<input type="text" name="fullName" defaultValue={doctor.fullName} required /></label>
                  <label>Slug<input type="text" name="slug" defaultValue={doctor.slug} /></label>
                  <label>Spécialité<input type="text" name="specialty" defaultValue={doctor.specialty || ''} /></label>
                  <label>Années d'expérience<input type="number" name="yearsExperience" defaultValue={doctor.yearsExperience || ''} /></label>
                </div>
                <label>Bio<textarea name="bio" rows="5" defaultValue={doctor.bio || ''} /></label>
                <div className="form-grid three-cols">
                  <label>Photo<input type="text" name="photo" defaultValue={doctor.photo || ''} /></label>
                  <label>Ordre<input type="number" name="order" defaultValue={doctor.order} /></label>
                  <label className="checkbox-row"><input type="checkbox" name="published" defaultChecked={doctor.published} /> Publié</label>
                </div>
                <button type="submit" className="button button-primary">Mettre à jour</button>
              </form>
            </details>
            <form action={deleteDoctorAction} className="top-space">
              <input type="hidden" name="id" value={doctor.id} />
              <button type="submit" className="button button-danger">Supprimer</button>
            </form>
          </article>
        ))}
      </section>
    </AdminShell>
  );
}
