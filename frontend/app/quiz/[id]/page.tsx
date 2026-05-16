"use client"
import Navbar from '@/components/Navbar';
import { useState, useEffect } from 'react';

export default function QuizAttempt() {
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes
  const [currentQuestion, setCurrentQuestion] = useState(0);

  // Mock quiz data
  const quiz = {
    title: 'Cyber Security Basics',
    questions: [
      { text: 'Which of the following is NOT a strong password practice?', options: ['Using special characters', 'Writing it on a sticky note', 'Using numbers', 'Using mixed case'], correct: 1 },
      { text: 'What does VPN stand for?', options: ['Virtual Private Network', 'Very Personal Node', 'Virtual Public Network', 'Verified Protocol Node'], correct: 0 }
    ]
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main className="container fade-in" style={{ padding: '3rem 20px', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        
        <div style={{ width: '100%', maxWidth: '800px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h1 style={{ color: 'var(--color-primary)', fontSize: '1.8rem' }}>{quiz.title}</h1>
          <div style={{ padding: '10px 20px', background: 'rgba(255,0,85,0.1)', border: '1px solid var(--color-accent)', borderRadius: '8px', color: 'var(--color-accent)', fontWeight: 'bold', fontFamily: 'Orbitron', fontSize: '1.2rem', boxShadow: '0 0 10px rgba(255,0,85,0.2)' }}>
            TIME REMAINING: {formatTime(timeLeft)}
          </div>
        </div>

        <div className="glass-panel" style={{ width: '100%', maxWidth: '800px', padding: '3rem' }}>
          <h3 style={{ color: 'var(--color-text-muted)', marginBottom: '1rem' }}>QUESTION {currentQuestion + 1} OF {quiz.questions.length}</h3>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '2rem', lineHeight: '1.5' }}>
            {quiz.questions[currentQuestion].text}
          </h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {quiz.questions[currentQuestion].options.map((opt, idx) => (
              <button 
                key={idx}
                className="cyber-input"
                style={{ textAlign: 'left', cursor: 'pointer', transition: 'all 0.2s ease', padding: '1rem 1.5rem' }}
                onMouseOver={(e) => { e.currentTarget.style.borderColor = 'var(--color-primary)'; e.currentTarget.style.boxShadow = 'inset 0 0 10px rgba(0, 240, 255, 0.2)'; }}
                onMouseOut={(e) => { e.currentTarget.style.borderColor = 'var(--glass-border)'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                {opt}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '3rem' }}>
            <button 
              className="neon-button secondary" 
              onClick={() => setCurrentQuestion(p => Math.max(0, p - 1))}
              disabled={currentQuestion === 0}
              style={{ opacity: currentQuestion === 0 ? 0.5 : 1 }}
            >
              Previous
            </button>
            
            {currentQuestion === quiz.questions.length - 1 ? (
              <button className="neon-button" style={{ borderColor: 'var(--color-accent)', color: 'var(--color-accent)' }}>
                Submit Protocol
              </button>
            ) : (
              <button className="neon-button" onClick={() => setCurrentQuestion(p => Math.min(quiz.questions.length - 1, p + 1))}>
                Next Node
              </button>
            )}
          </div>
        </div>

      </main>
    </div>
  );
}
