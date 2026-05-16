"use client"
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Register() {
  const router = useRouter();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/dashboard');
  };

  return (
    <main className="container fade-in" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
      <div className="glass-panel" style={{ padding: '3rem', width: '100%', maxWidth: '400px' }}>
        <h2 style={{ color: 'var(--color-secondary)', textAlign: 'center', marginBottom: '2rem' }}>NEW RECRUIT</h2>
        <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--color-text-muted)' }}>Alias (Name)</label>
            <input type="text" className="cyber-input" placeholder="Cyber Runner" required />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--color-text-muted)' }}>Identifier (Email)</label>
            <input type="email" className="cyber-input" placeholder="user@cyber.net" required />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--color-text-muted)' }}>Passcode</label>
            <input type="password" className="cyber-input" placeholder="••••••••" required />
          </div>
          <button type="submit" className="neon-button secondary" style={{ marginTop: '1rem', width: '100%' }}>Initialize</button>
        </form>
        <div style={{ marginTop: '2rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
          Already registered? <Link href="/login" style={{ color: 'var(--color-primary)' }}>Access Terminal</Link>
        </div>
      </div>
    </main>
  );
}
