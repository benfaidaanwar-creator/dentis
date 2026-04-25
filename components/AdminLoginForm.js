'use client';

import { useActionState } from 'react';
import { loginAction } from '@/app/admin/actions';

const initialState = { ok: false, message: '' };

export default function AdminLoginForm() {
  const [state, action, pending] = useActionState(loginAction, initialState);

  return (
    <form action={action} className="card auth-card form">
      <h1>Connexion administrateur</h1>
      <p>Connectez-vous pour modifier le contenu, les services, les articles et les formulaires du site.</p>
      <label>
        Email
        <input type="email" name="email" required />
      </label>
      <label>
        Mot de passe
        <input type="password" name="password" required />
      </label>
      <button type="submit" className="button button-primary" disabled={pending}>
        {pending ? 'Connexion...' : 'Se connecter'}
      </button>
      {state.message ? <p className={state.ok ? 'form-success' : 'form-error'}>{state.message}</p> : null}
    </form>
  );
}
