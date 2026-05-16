import Navbar from '@/components/Navbar';

export default function Leaderboard() {
  const leaders = [
    { rank: 1, name: 'Neo', score: 9800, badge: 'Grandmaster' },
    { rank: 2, name: 'Trinity', score: 9500, badge: 'Master' },
    { rank: 3, name: 'Morpheus', score: 9200, badge: 'Diamond' },
    { rank: 4, name: 'Cypher', score: 8100, badge: 'Platinum' },
    { rank: 5, name: 'Switch', score: 7800, badge: 'Gold' },
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main className="container fade-in" style={{ padding: '3rem 20px', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <h1 style={{ color: 'var(--color-primary)', marginBottom: '2rem', fontSize: '2.5rem', textShadow: 'var(--neon-glow-primary)' }}>GLOBAL RANKINGS</h1>
        
        <div className="glass-panel" style={{ width: '100%', maxWidth: '800px', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: 'rgba(0,0,0,0.6)', borderBottom: '1px solid var(--color-primary)' }}>
                <th style={{ padding: '1.5rem', color: 'var(--color-primary)', fontFamily: 'Orbitron' }}>RANK</th>
                <th style={{ padding: '1.5rem', color: 'var(--color-primary)', fontFamily: 'Orbitron' }}>ALIAS</th>
                <th style={{ padding: '1.5rem', color: 'var(--color-primary)', fontFamily: 'Orbitron' }}>SCORE</th>
                <th style={{ padding: '1.5rem', color: 'var(--color-primary)', fontFamily: 'Orbitron' }}>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {leaders.map((leader) => (
                <tr key={leader.rank} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', transition: 'background 0.3s ease' }}>
                  <td style={{ padding: '1.5rem', fontSize: '1.2rem', fontWeight: 'bold', color: leader.rank <= 3 ? 'var(--color-accent)' : 'var(--color-text)' }}>
                    #{leader.rank}
                  </td>
                  <td style={{ padding: '1.5rem', fontSize: '1.2rem' }}>{leader.name}</td>
                  <td style={{ padding: '1.5rem', color: 'var(--color-secondary)', fontWeight: 'bold' }}>{leader.score}</td>
                  <td style={{ padding: '1.5rem' }}>
                    <span style={{ padding: '4px 12px', background: 'rgba(112,0,255,0.2)', border: '1px solid var(--color-secondary)', borderRadius: '12px', fontSize: '0.8rem', color: 'var(--color-secondary)' }}>
                      {leader.badge}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
