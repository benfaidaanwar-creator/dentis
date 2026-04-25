export const dynamic = 'force-dynamic';

import AdminShell from '@/components/AdminShell';
import { deleteMessageAction, updateMessageStatusAction } from '@/app/admin/actions';
import prisma from '@/lib/prisma';
import { formatDate } from '@/lib/utils';

export default async function AdminMessagesPage() {
  const items = await prisma.contactMessage.findMany({ orderBy: { createdAt: 'desc' } });

  return (
    <AdminShell title="Messages" description="Retrouvez ici les messages envoyés via le formulaire de contact.">
      <section className="table-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Nom</th>
              <th>Contact</th>
              <th>Sujet</th>
              <th>Message</th>
              <th>Statut</th>
              <th>Reçu le</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.phone}<br />{item.email}</td>
                <td>{item.subject || '—'}</td>
                <td className="table-message">{item.message}</td>
                <td>{item.status}</td>
                <td>{formatDate(item.createdAt)}</td>
                <td>
                  <form action={updateMessageStatusAction} className="inline-form">
                    <input type="hidden" name="id" value={item.id} />
                    <select name="status" defaultValue={item.status}>
                      <option value="new">new</option>
                      <option value="read">read</option>
                      <option value="closed">closed</option>
                    </select>
                    <button type="submit" className="button button-secondary small">OK</button>
                  </form>
                  <form action={deleteMessageAction} className="inline-form top-space-small">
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
