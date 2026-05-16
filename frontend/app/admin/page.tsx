"use client"
import Navbar from '@/components/Navbar';
import { useState } from 'react';

export default function AdminDashboard() {
  const [quizzes, setQuizzes] = useState([
    { id: '1', title: 'Cyber Security Basics', difficulty: 'Easy', timeLimit: 10 },
    { id: '2', title: 'Advanced Network Protocols', difficulty: 'Hard', timeLimit: 20 },
  ]);

  const handleDelete = (id: string) => {
    setQuizzes(quizzes.filter(q => q.id !== id));
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main className="container fade-in" style={{ padding: '3rem 20px', flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h1 style={{ color: 'var(--color-accent)' }}>Admin Control Panel</h1>
          <button className="neon-button" style={{ borderColor: 'var(--color-secondary)', color: 'var(--color-secondary)' }}>
            + Create New Protocol
          </button>
        </div>

        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem', color: 'var(--color-text)' }}>Active Quizzes</h2>
          
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--color-primary)' }}>
                <th style={{ padding: '1rem', color: 'var(--color-primary)' }}>Title</th>
                <th style={{ padding: '1rem', color: 'var(--color-primary)' }}>Difficulty</th>
                <th style={{ padding: '1rem', color: 'var(--color-primary)' }}>Time Limit</th>
                <th style={{ padding: '1rem', color: 'var(--color-primary)' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {quizzes.map((quiz) => (
                <tr key={quiz.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '1rem' }}>{quiz.title}</td>
                  <td style={{ padding: '1rem' }}>{quiz.difficulty}</td>
                  <td style={{ padding: '1rem' }}>{quiz.timeLimit} mins</td>
                  <td style={{ padding: '1rem', display: 'flex', gap: '1rem' }}>
                    <button style={{ background: 'transparent', border: 'none', color: 'var(--color-primary)', cursor: 'pointer' }}>Edit</button>
                    <button onClick={() => handleDelete(quiz.id)} style={{ background: 'transparent', border: 'none', color: 'var(--color-accent)', cursor: 'pointer' }}>Delete</button>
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
