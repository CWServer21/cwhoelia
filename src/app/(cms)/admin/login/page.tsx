import { redirect } from 'next/navigation';
import { hasSession } from '@/lib/cms/auth';
import { LoginForm } from './login-form';

export default async function LoginPage() {
  if (await hasSession()) redirect('/admin');
  return (
    <main className="cms-login">
      <h1>CWHotelia CMS</h1>
      <LoginForm />
    </main>
  );
}
