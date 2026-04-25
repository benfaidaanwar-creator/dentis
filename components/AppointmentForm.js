'use client';

import { useActionState } from 'react';
import { submitAppointmentAction } from '@/app/actions';

const initialState = { ok: false, message: '' };

export default function AppointmentForm({ services = [] }) {
  const [state, action, pending] = useActionState(submitAppointmentAction, initialState);

  return (
    <form id="rendez-vous" action={action} className="form card">
      <div className="form-grid two-cols">
        <label>
          Nom complet
          <input type="text" name="name" required />
        </label>
        <label>
          Téléphone
          <input type="tel" name="phone" required />
        </label>
      </div>
      <div className="form-grid two-cols">
        <label>
          Email
          <input type="email" name="email" />
        </label>
        <label>
          Date souhaitée
          <input type="date" name="preferredDate" />
        </label>
      </div>
      <label>
        Soin souhaité
        <select name="preferredService">
          <option value="">Choisir un service</option>
          {services.map((service) => (
            <option key={service.slug} value={service.title}>{service.title}</option>
          ))}
        </select>
      </label>
      <label>
        Message
        <textarea name="message" rows="5" />
      </label>
      <button type="submit" className="button button-primary" disabled={pending}>
        {pending ? 'Envoi...' : 'Demander un rendez-vous'}
      </button>
      {state.message ? <p className={state.ok ? 'form-success' : 'form-error'}>{state.message}</p> : null}
    </form>
  );
}
