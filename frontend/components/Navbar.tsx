import Link from 'next/link';

export default function Navbar() {
  return (
    <nav style={{ padding: '1rem 2rem', background: 'var(--glass-bg)', backdropFilter: 'var(--glass-blur)', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <Link href="/" style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '1.5rem', color: 'var(--color-primary)', textShadow: 'var(--neon-glow-primary)', fontWeight: 'bold' }}>
        CYBER QUIZ
      </Link>
      <div style={{ display: 'flex', gap: '1.5rem' }}>
        <Link href="/dashboard" className="neon-button" style={{ fontSize: '0.8rem', padding: '8px 16px' }}>Dashboard</Link>
        <Link href="/leaderboard" className="neon-button secondary" style={{ fontSize: '0.8rem', padding: '8px 16px' }}>Leaderboard</Link>
      </div>
    </nav>
  );
}
