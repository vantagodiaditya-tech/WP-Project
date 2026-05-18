"use client"
import Navbar from '@/components/Navbar';
import Link from 'next/link';
import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Search, Trophy, Medal, Star } from 'lucide-react';

export default function Dashboard() {
  const [searchTerm, setSearchTerm] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('All');

  // Mock data for UI demonstration
  const allQuizzes = [
    { id: '1', title: 'Cyber Security Basics', difficulty: 'Easy', timeLimit: 10 },
    { id: '2', title: 'Advanced Network Protocols', difficulty: 'Hard', timeLimit: 20 },
    { id: '3', title: 'Quantum Computing Intro', difficulty: 'Medium', timeLimit: 15 },
    { id: '4', title: 'Ethical Hacking 101', difficulty: 'Medium', timeLimit: 15 },
    { id: '5', title: 'Cryptography', difficulty: 'Hard', timeLimit: 30 },
  ];

  const performanceData = [
    { name: 'Wk 1', score: 65 },
    { name: 'Wk 2', score: 72 },
    { name: 'Wk 3', score: 85 },
    { name: 'Wk 4', score: 78 },
    { name: 'Wk 5', score: 92 },
  ];

  const filteredQuizzes = allQuizzes.filter(quiz => {
    const matchesSearch = quiz.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDiff = difficultyFilter === 'All' || quiz.difficulty === difficultyFilter;
    return matchesSearch && matchesDiff;
  });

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
              <div style={{ marginTop: '1rem' }}>
                <span style={{ color: 'var(--color-text-muted)', display: 'block', marginBottom: '0.5rem' }}>Exp Progress:</span>
                <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: '70%', height: '100%', background: 'var(--color-primary)', boxShadow: '0 0 10px var(--color-primary)' }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '2rem' }}>
            <h2 style={{ color: 'var(--color-secondary)', marginBottom: '1rem', fontSize: '1.5rem' }}>Performance Trend</h2>
            <div style={{ height: '200px', width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="name" stroke="var(--color-text-muted)" />
                  <YAxis stroke="var(--color-text-muted)" />
                  <Tooltip contentStyle={{ backgroundColor: 'var(--color-bg-light)', border: '1px solid var(--color-primary)' }} />
                  <Line type="monotone" dataKey="score" stroke="var(--color-primary)" strokeWidth={3} dot={{ fill: 'var(--color-primary)', r: 4 }} activeDot={{ r: 8, fill: 'var(--color-accent)' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '2rem', gridColumn: '1 / -1' }}>
            <h2 style={{ color: 'var(--color-secondary)', marginBottom: '1.5rem', fontSize: '1.5rem' }}>Achievements</h2>
            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-muted)' }}>
                <div style={{ padding: '1rem', borderRadius: '50%', background: 'rgba(0, 240, 255, 0.1)', border: '1px solid var(--color-primary)', boxShadow: '0 0 15px rgba(0,240,255,0.3)' }}>
                  <Trophy size={32} color="var(--color-primary)" />
                </div>
                <span>First Win</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-muted)' }}>
                <div style={{ padding: '1rem', borderRadius: '50%', background: 'rgba(255, 0, 85, 0.1)', border: '1px solid var(--color-accent)', boxShadow: '0 0 15px rgba(255,0,85,0.3)' }}>
                  <Medal size={32} color="var(--color-accent)" />
                </div>
                <span>Flawless</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-muted)' }}>
                <div style={{ padding: '1rem', borderRadius: '50%', background: 'rgba(112, 0, 255, 0.1)', border: '1px solid var(--color-secondary)', boxShadow: '0 0 15px rgba(112,0,255,0.3)' }}>
                  <Star size={32} color="var(--color-secondary)" />
                </div>
                <span>7 Day Streak</span>
              </div>
            </div>
          </div>

          <div style={{ gridColumn: '1 / -1' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', marginTop: '1rem', flexWrap: 'wrap', gap: '1rem' }}>
              <h2 style={{ color: 'var(--color-primary)', margin: 0 }}>Available Missions (Quizzes)</h2>
              
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ position: 'relative' }}>
                  <Search size={18} color="var(--color-text-muted)" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
                  <input 
                    type="text" 
                    placeholder="Search missions..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                      background: 'rgba(0,0,0,0.5)',
                      border: '1px solid var(--glass-border)',
                      color: 'var(--color-text)',
                      padding: '0.5rem 1rem 0.5rem 2.5rem',
                      borderRadius: '4px',
                      outline: 'none',
                      fontFamily: 'inherit'
                    }}
                  />
                </div>
                <select 
                  value={difficultyFilter}
                  onChange={(e) => setDifficultyFilter(e.target.value)}
                  style={{
                    background: 'rgba(0,0,0,0.5)',
                    border: '1px solid var(--glass-border)',
                    color: 'var(--color-text)',
                    padding: '0.5rem 1rem',
                    borderRadius: '4px',
                    outline: 'none',
                    fontFamily: 'inherit',
                    cursor: 'pointer'
                  }}
                >
                  <option value="All">All Difficulties</option>
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>
            </div>

            {filteredQuizzes.length === 0 ? (
              <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                No missions found matching your criteria.
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '1.5rem' }}>
                {filteredQuizzes.map((quiz) => (
                  <div key={quiz.id} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', transition: 'transform 0.3s ease, box-shadow 0.3s ease' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                    <h3 style={{ fontSize: '1.2rem' }}>{quiz.title}</h3>
                    <div style={{ display: 'flex', gap: '1rem', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                      <span style={{ padding: '4px 8px', background: 'rgba(0,0,0,0.5)', borderRadius: '4px' }}>Diff: <span style={{ color: quiz.difficulty === 'Hard' ? 'var(--color-accent)' : quiz.difficulty === 'Medium' ? '#ffaa00' : 'var(--color-secondary)' }}>{quiz.difficulty}</span></span>
                      <span style={{ padding: '4px 8px', background: 'rgba(0,0,0,0.5)', borderRadius: '4px' }}>Time: {quiz.timeLimit}m</span>
                    </div>
                    <Link href={`/quiz/${quiz.id}`} className="neon-button" style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>Initialize Sequence</Link>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </main>
    </div>
  );
}
