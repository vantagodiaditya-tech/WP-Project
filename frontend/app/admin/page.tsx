"use client"
import Navbar from '@/components/Navbar';
import { useState } from 'react';

type Quiz = {
  id: string;
  title: string;
  difficulty: string;
  timeLimit: number;
};

export default function AdminDashboard() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([
    { id: '1', title: 'Cyber Security Basics', difficulty: 'Easy', timeLimit: 10 },
    { id: '2', title: 'Advanced Network Protocols', difficulty: 'Hard', timeLimit: 20 },
  ]);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingQuiz, setEditingQuiz] = useState<Quiz | null>(null);
  const [formData, setFormData] = useState({ title: '', difficulty: 'Easy', timeLimit: 10 });

  const handleDelete = (id: string) => {
    setQuizzes(quizzes.filter(q => q.id !== id));
  };

  const handleEdit = (quiz: Quiz) => {
    setEditingQuiz(quiz);
    setFormData({ title: quiz.title, difficulty: quiz.difficulty, timeLimit: quiz.timeLimit });
    setIsFormOpen(true);
  };

  const handleCreateNew = () => {
    setEditingQuiz(null);
    setFormData({ title: '', difficulty: 'Easy', timeLimit: 10 });
    setIsFormOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingQuiz) {
      setQuizzes(quizzes.map(q => q.id === editingQuiz.id ? { ...q, ...formData } : q));
    } else {
      setQuizzes([...quizzes, { id: Date.now().toString(), ...formData }]);
    }
    setIsFormOpen(false);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main className="container fade-in" style={{ padding: '3rem 20px', flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <h1 style={{ color: 'var(--color-accent)' }}>Admin Control Panel</h1>
          <button onClick={handleCreateNew} className="neon-button" style={{ borderColor: 'var(--color-secondary)', color: 'var(--color-secondary)' }}>
            + Create New Protocol
          </button>
        </div>

        {isFormOpen && (
          <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem', border: '1px solid var(--color-secondary)' }}>
            <h2 style={{ marginBottom: '1.5rem', color: 'var(--color-secondary)' }}>{editingQuiz ? 'Edit Protocol' : 'New Protocol Setup'}</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--color-text-muted)' }}>Quiz Title</label>
                <input 
                  type="text" 
                  value={formData.title} 
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  required
                  style={{ width: '100%', padding: '0.8rem', background: 'rgba(0,0,0,0.5)', border: '1px solid var(--glass-border)', color: 'white', borderRadius: '4px' }}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--color-text-muted)' }}>Difficulty</label>
                  <select 
                    value={formData.difficulty} 
                    onChange={(e) => setFormData({...formData, difficulty: e.target.value})}
                    style={{ width: '100%', padding: '0.8rem', background: 'rgba(0,0,0,0.5)', border: '1px solid var(--glass-border)', color: 'white', borderRadius: '4px' }}
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--color-text-muted)' }}>Time Limit (minutes)</label>
                  <input 
                    type="number" 
                    min="1"
                    value={formData.timeLimit} 
                    onChange={(e) => setFormData({...formData, timeLimit: parseInt(e.target.value)})}
                    required
                    style={{ width: '100%', padding: '0.8rem', background: 'rgba(0,0,0,0.5)', border: '1px solid var(--glass-border)', color: 'white', borderRadius: '4px' }}
                  />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button type="submit" className="neon-button">
                  {editingQuiz ? 'Save Changes' : 'Deploy Protocol'}
                </button>
                <button type="button" onClick={() => setIsFormOpen(false)} className="neon-button secondary">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="glass-panel" style={{ padding: '2rem', overflowX: 'auto' }}>
          <h2 style={{ marginBottom: '1.5rem', color: 'var(--color-text)' }}>Active Quizzes</h2>
          
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '600px' }}>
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
                  <td style={{ padding: '1rem' }}>
                    <span style={{ color: quiz.difficulty === 'Hard' ? 'var(--color-accent)' : quiz.difficulty === 'Medium' ? '#ffaa00' : 'var(--color-secondary)' }}>
                      {quiz.difficulty}
                    </span>
                  </td>
                  <td style={{ padding: '1rem' }}>{quiz.timeLimit} mins</td>
                  <td style={{ padding: '1rem', display: 'flex', gap: '1rem' }}>
                    <button onClick={() => handleEdit(quiz)} style={{ background: 'transparent', border: 'none', color: 'var(--color-primary)', cursor: 'pointer', fontSize: '1rem' }}>Edit</button>
                    <button onClick={() => handleDelete(quiz.id)} style={{ background: 'transparent', border: 'none', color: 'var(--color-accent)', cursor: 'pointer', fontSize: '1rem' }}>Delete</button>
                  </td>
                </tr>
              ))}
              {quizzes.length === 0 && (
                <tr>
                  <td colSpan={4} style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                    No active quizzes found. Create a new protocol.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
