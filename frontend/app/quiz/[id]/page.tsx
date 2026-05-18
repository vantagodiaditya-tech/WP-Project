"use client"
import Navbar from '@/components/Navbar';
import { useState, useEffect } from 'react';

export default function QuizAttempt() {
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Mock quiz data
  const quiz = {
    title: 'Cyber Security Basics',
    questions: [
      { text: 'Which of the following is NOT a strong password practice?', options: ['Using special characters', 'Writing it on a sticky note', 'Using numbers', 'Using mixed case'], correct: 1 },
      { text: 'What does VPN stand for?', options: ['Virtual Private Network', 'Very Personal Node', 'Virtual Public Network', 'Verified Protocol Node'], correct: 0 },
      { text: 'What type of cyber attack involves tricking users into revealing sensitive information?', options: ['DDoS', 'Man-in-the-Middle', 'Phishing', 'Ransomware'], correct: 2 },
      { text: 'What is the main purpose of a firewall?', options: ['To speed up internet connection', 'To monitor and control network traffic', 'To store passwords securely', 'To remove computer viruses'], correct: 1 },
      { text: 'Which protocol ensures secure, encrypted communication over the web?', options: ['HTTP', 'FTP', 'HTTPS', 'Telnet'], correct: 2 },
      { text: 'What does Two-Factor Authentication (2FA) provide?', options: ['An extra layer of security', 'A faster login process', 'Automatic password recovery', 'Free antivirus protection'], correct: 0 },
      { text: 'What is the definition of "Malware"?', options: ['Hardware malfunctions', 'Malicious software designed to cause harm', 'A secure network protocol', 'A type of firewall'], correct: 1 },
      { text: 'In cybersecurity, what is a "Zero-Day" vulnerability?', options: ['A bug that takes 0 days to fix', 'An attack that happens at midnight', 'A flaw unknown to the software vendor', 'A network with zero connected devices'], correct: 2 },
      { text: 'What does DDoS stand for?', options: ['Distributed Data over Server', 'Direct Download of Software', 'Distributed Denial of Service', 'Dynamic Data Output System'], correct: 2 },
      { text: 'Why are regular software updates and patches important?', options: ['To change the user interface', 'To fix security vulnerabilities', 'To increase hard drive space', 'To slow down the computer'], correct: 1 }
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
          {!isSubmitted && (
            <div style={{ padding: '10px 20px', background: 'rgba(255,0,85,0.1)', border: '1px solid var(--color-accent)', borderRadius: '8px', color: 'var(--color-accent)', fontWeight: 'bold', fontFamily: 'Orbitron', fontSize: '1.2rem', boxShadow: '0 0 10px rgba(255,0,85,0.2)' }}>
              TIME REMAINING: {formatTime(timeLeft)}
            </div>
          )}
        </div>

        {isSubmitted ? (
          <div className="glass-panel fade-in" style={{ width: '100%', maxWidth: '800px', padding: '3rem', textAlign: 'center' }}>
            <h2 style={{ fontSize: '2rem', color: 'var(--color-primary)', marginBottom: '1rem' }}>PROTOCOL COMPLETE</h2>
            <div style={{ fontSize: '4rem', fontWeight: 'bold', color: 'var(--color-accent)', margin: '2rem 0', textShadow: '0 0 20px rgba(255,0,85,0.5)' }}>
              {quiz.questions.reduce((acc, q, idx) => acc + (answers[idx] === q.correct ? 1 : 0), 0)} / {quiz.questions.length}
            </div>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '1.2rem', marginBottom: '2rem' }}>
              Your data has been securely transmitted to the main server.
            </p>
            <button className="neon-button" onClick={() => window.location.href = '/dashboard'}>
              Return to Dashboard
            </button>
          </div>
        ) : (
        <div className="glass-panel" style={{ width: '100%', maxWidth: '800px', padding: '3rem' }}>
          <h3 style={{ color: 'var(--color-text-muted)', marginBottom: '1rem' }}>QUESTION {currentQuestion + 1} OF {quiz.questions.length}</h3>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '2rem', lineHeight: '1.5' }}>
            {quiz.questions[currentQuestion].text}
          </h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {quiz.questions[currentQuestion].options.map((opt, idx) => {
              const isSelected = answers[currentQuestion] === idx;
              return (
                <button 
                  key={idx}
                  className="cyber-input"
                  onClick={() => setAnswers(prev => ({ ...prev, [currentQuestion]: idx }))}
                  style={{ 
                    textAlign: 'left', 
                    cursor: 'pointer', 
                    transition: 'all 0.2s ease', 
                    padding: '1rem 1.5rem',
                    borderColor: isSelected ? 'var(--color-primary)' : 'var(--glass-border)',
                    boxShadow: isSelected ? 'inset 0 0 10px rgba(0, 240, 255, 0.2), 0 0 15px rgba(0, 240, 255, 0.1)' : 'none',
                    background: isSelected ? 'rgba(0, 240, 255, 0.05)' : 'transparent'
                  }}
                  onMouseOver={(e) => { 
                    if (!isSelected) {
                      e.currentTarget.style.borderColor = 'var(--color-primary)'; 
                      e.currentTarget.style.boxShadow = 'inset 0 0 10px rgba(0, 240, 255, 0.2)'; 
                    }
                  }}
                  onMouseOut={(e) => { 
                    if (!isSelected) {
                      e.currentTarget.style.borderColor = 'var(--glass-border)'; 
                      e.currentTarget.style.boxShadow = 'none'; 
                    }
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div style={{ 
                      width: '18px', 
                      height: '18px', 
                      borderRadius: '50%', 
                      border: `2px solid ${isSelected ? 'var(--color-primary)' : 'var(--color-text-muted)'}`,
                      background: isSelected ? 'var(--color-primary)' : 'transparent',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      boxShadow: isSelected ? '0 0 8px var(--color-primary)' : 'none'
                    }}>
                      {isSelected && <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#090a0f' }} />}
                    </div>
                    <span style={{ color: isSelected ? 'var(--color-primary)' : 'inherit', fontWeight: isSelected ? 'bold' : 'normal' }}>{opt}</span>
                  </div>
                </button>
              );
            })}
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
              <button 
                className="neon-button" 
                style={{ borderColor: 'var(--color-accent)', color: 'var(--color-accent)' }}
                onClick={() => setIsSubmitted(true)}
              >
                Submit Protocol
              </button>
            ) : (
              <button className="neon-button" onClick={() => setCurrentQuestion(p => Math.min(quiz.questions.length - 1, p + 1))}>
                Next Node
              </button>
            )}
          </div>
        </div>
        )}

      </main>
    </div>
  );
}
