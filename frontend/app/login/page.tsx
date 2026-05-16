"use client"
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Login() {
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/dashboard');
  };

  return (
    <main className="container fade-in" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
      <div className="glass-panel" style={{ padding: '3rem', width: '100%', maxWidth: '400px' }}>
        <h2 style={{ color: 'var(--color-primary)', textAlign: 'center', marginBottom: '2rem' }}>ACCESS TERMINAL</h2>
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--color-text-muted)' }}>Identifier (Email)</label>
            <input type="email" className="cyber-input" placeholder="user@cyber.net" required />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--color-text-muted)' }}>Passcode</label>
            <input type="password" className="cyber-input" placeholder="••••••••" required />
          </div>
          <button type="submit" className="neon-button" style={{ marginTop: '1rem', width: '100%' }}>Authenticate</button>
        </form>
        <div style={{ marginTop: '2rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
          New recruit? <Link href="/register" style={{ color: 'var(--color-secondary)' }}>Initialize Profile</Link>
        </div>
      </div>
    </main>
  );
}
