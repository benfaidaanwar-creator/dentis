export const dynamic = 'force-dynamic';

import AdminShell from '@/components/AdminShell';
import { deleteAppointmentAction, updateAppointmentStatusAction } from '@/app/admin/actions';
import prisma from '@/lib/prisma';
import { formatDate } from '@/lib/utils';

export default async function AdminAppointmentsPage() {
  const items = await prisma.appointment.findMany({ orderBy: { createdAt: 'desc' } });

  return (
    <AdminShell title="Rendez-vous" description="Suivez les demandes envoyées depuis le site.">
      <section className="table-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Nom</th>
              <th>Contact</th>
              <th>Service</th>
              <th>Date souhaitée</th>
              <th>Statut</th>
              <th>Reçu le</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>
                  <strong>{item.name}</strong>
                  <p className="table-note">{item.message}</p>
                </td>
                <td>{item.phone}<br />{item.email}</td>
                <td>{item.preferredService}</td>
                <td>{item.preferredDate || '—'}</td>
                <td>{item.status}</td>
                <td>{formatDate(item.createdAt)}</td>
                <td>
                  <form action={updateAppointmentStatusAction} className="inline-form">
                    <input type="hidden" name="id" value={item.id} />
                    <select name="status" defaultValue={item.status}>
                      <option value="new">new</option>
                      <option value="contacted">contacted</option>
                      <option value="closed">closed</option>
                    </select>
                    <button type="submit" className="button button-secondary small">OK</button>
                  </form>
                  <form action={deleteAppointmentAction} className="inline-form top-space-small">
                    <input type="hidden" name="id" value={item.id} />
                    <button type="submit" className="button button-danger small">Supprimer</button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </AdminShell>
  );
}
