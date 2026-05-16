import Navbar from '@/components/Navbar';
import Link from 'next/link';

export default function Dashboard() {
  // Mock data for UI demonstration
  const availableQuizzes = [
    { id: '1', title: 'Cyber Security Basics', difficulty: 'Easy', timeLimit: 10 },
    { id: '2', title: 'Advanced Network Protocols', difficulty: 'Hard', timeLimit: 20 },
    { id: '3', title: 'Quantum Computing Intro', difficulty: 'Medium', timeLimit: 15 },
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main className="container fade-in" style={{ padding: '3rem 20px', flex: 1 }}>
        <h1 style={{ color: 'var(--color-text)', marginBottom: '2rem' }}>Student Dashboard</h1>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <h2 style={{ color: 'var(--color-secondary)', marginBottom: '1rem', fontSize: '1.5rem' }}>Your Stats</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--color-text-muted)' }}>Quizzes Completed:</span>
                <span style={{ color: 'var(--color-primary)', fontWeight: 'bold' }}>12</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--color-text-muted)' }}>Average Score:</span>
                <span style={{ color: 'var(--color-primary)', fontWeight: 'bold' }}>85%</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--color-text-muted)' }}>Global Rank:</span>
                <span style={{ color: 'var(--color-accent)', fontWeight: 'bold' }}>#42</span>
              </div>
            </div>
          </div>

          <div style={{ gridColumn: '1 / -1' }}>
            <h2 style={{ color: 'var(--color-primary)', marginBottom: '1.5rem', marginTop: '1rem' }}>Available Missions (Quizzes)</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '1.5rem' }}>
              {availableQuizzes.map((quiz) => (
                <div key={quiz.id} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <h3 style={{ fontSize: '1.2rem' }}>{quiz.title}</h3>
                  <div style={{ display: 'flex', gap: '1rem', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                    <span style={{ padding: '4px 8px', background: 'rgba(0,0,0,0.5)', borderRadius: '4px' }}>Diff: <span style={{ color: quiz.difficulty === 'Hard' ? 'var(--color-accent)' : 'var(--color-secondary)' }}>{quiz.difficulty}</span></span>
                    <span style={{ padding: '4px 8px', background: 'rgba(0,0,0,0.5)', borderRadius: '4px' }}>Time: {quiz.timeLimit}m</span>
                  </div>
                  <Link href={`/quiz/${quiz.id}`} className="neon-button" style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>Initialize Sequence</Link>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
