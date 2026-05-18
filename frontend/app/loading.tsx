export default function Loading() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      background: 'var(--color-bg)',
      color: 'var(--color-primary)'
    }}>
      <div className="cyber-spinner" style={{
        width: '80px',
        height: '80px',
        border: '4px solid var(--color-bg-light)',
        borderTop: '4px solid var(--color-primary)',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite',
        boxShadow: '0 0 15px var(--color-primary)'
      }}></div>
      <h2 style={{
        marginTop: '2rem',
        textTransform: 'uppercase',
        letterSpacing: '4px',
        animation: 'pulse 2s infinite',
        textShadow: 'var(--neon-glow-primary)'
      }}>
        Initializing...
      </h2>
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes pulse {
          0% { opacity: 0.5; }
          50% { opacity: 1; text-shadow: 0 0 20px var(--color-primary); }
          100% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
}
