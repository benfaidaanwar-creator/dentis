'use client';

import { useActionState } from 'react';
import { submitContactAction } from '@/app/actions';

const initialState = { ok: false, message: '' };

export default function ContactForm() {
  const [state, action, pending] = useActionState(submitContactAction, initialState);

  return (
    <form action={action} className="form card">
      <div className="form-grid two-cols">
        <label>
          Nom complet
          <input type="text" name="name" required />
        </label>
        <label>
          Téléphone
          <input type="tel" name="phone" />
        </label>
      </div>
      <div className="form-grid two-cols">
        <label>
          Email
          <input type="email" name="email" />
        </label>
        <label>
          Sujet
          <input type="text" name="subject" />
        </label>
      </div>
      <label>
        Message
        <textarea name="message" rows="5" required />
      </label>
      <button type="submit" className="button button-primary" disabled={pending}>
        {pending ? 'Envoi...' : 'Envoyer le message'}
      </button>
      {state.message ? <p className={state.ok ? 'form-success' : 'form-error'}>{state.message}</p> : null}
    </form>
  );
}
