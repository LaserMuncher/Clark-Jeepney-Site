import { Link } from 'react-router-dom';

export default function NotFound() {
    return (
        <div style={{
            minHeight: '100dvh',
            background: '#0f172a',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem 1.5rem',
            textAlign: 'center',
        }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🚌</div>
            <h1 style={{
                fontSize: '5rem', fontWeight: 900,
                background: 'linear-gradient(135deg, #f59e0b, #fbbf24)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                lineHeight: 1, marginBottom: '0.5rem',
            }}>404</h1>
            <p style={{ fontSize: '1.2rem', fontWeight: 700, color: '#f1f5f9', marginBottom: '0.5rem' }}>
                Route Not Found
            </p>
            <p style={{
                fontSize: '0.9rem', color: '#64748b',
                maxWidth: '280px', lineHeight: 1.6, marginBottom: '2rem',
            }}>
                This jeep doesn't exist yet. Make sure the URL is correct, or go back home and choose a color.
            </p>
            <Link
                to="/"
                style={{
                    display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                    background: 'rgba(245,158,11,0.15)',
                    border: '1.5px solid rgba(245,158,11,0.4)',
                    color: '#fbbf24',
                    padding: '0.75rem 1.75rem',
                    borderRadius: '99px',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                }}
            >
                ← Back to ClarkRide
            </Link>
        </div>
    );
}
