import Link from 'next/link';

export default function Home() {
  return (
    <main className="container fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', textAlign: 'center' }}>
      <h1 style={{ fontSize: '4rem', color: 'var(--color-primary)', textShadow: 'var(--neon-glow-primary)', marginBottom: '1rem' }}>
        CYBER QUIZ PLATFORM
      </h1>
      <p style={{ fontSize: '1.2rem', color: 'var(--color-text-muted)', marginBottom: '2.5rem', maxWidth: '600px' }}>
        Step into the future of learning. Test your knowledge, climb the leaderboard, and unlock your true potential in our immersive cyber environment.
      </p>
      
      <div className="glass-panel" style={{ padding: '2.5rem', display: 'flex', gap: '1.5rem', flexDirection: 'column', alignItems: 'center' }}>
        <h2 style={{ marginBottom: '1rem' }}>Are you ready?</h2>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link href="/login" className="neon-button">
            Login
          </Link>
          <Link href="/register" className="neon-button secondary">
            Register
          </Link>
        </div>
      </div>
    </main>
  );
}
