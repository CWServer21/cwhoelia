'use client';

import { useActionState } from 'react';
import { login } from '@/lib/cms/actions';

export function LoginForm() {
  const [error, action, pending] = useActionState(login, null);
  return (
    <form action={action} className="cms-card cms-field">
      <label htmlFor="password">Password</label>
      <input
        id="password"
        name="password"
        type="password"
        autoComplete="current-password"
        required
        autoFocus
        aria-describedby={error ? 'login-error' : undefined}
      />
      {error && (
        <p id="login-error" className="cms-error" role="alert">
          {error}
        </p>
      )}
      <button className="cms-primary" disabled={pending}>
        {pending ? 'Logging in…' : 'Log in'}
      </button>
    </form>
  );
}
