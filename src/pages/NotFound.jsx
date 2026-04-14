import { Link } from 'react-router-dom';

export default function NotFound() {
    return (
        <div className="min-h-dvh flex flex-col items-center justify-center text-center" style={{ background: '#0f172a', padding: '2rem 1.5rem' }}>
            <div className="text-6xl mb-4">🚌</div>
            <h1 className="font-black mb-2"
                style={{
                    fontSize: '5rem',
                    background: 'linear-gradient(135deg, #f59e0b, #fbbf24)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text', lineHeight: 1,
                }}>
                404
            </h1>
            <p className="text-xl font-bold mb-2" style={{ color: '#f1f5f9' }}>
                Route Not Found
            </p>
            <p className="text-sm leading-relaxed mb-8" style={{ color: '#64748b', maxWidth: '280px' }}>
                This jeep doesn't exist yet. Make sure the URL is correct, or go back home and choose a color.
            </p>
            <Link
                to="/"
                className="inline-flex items-center gap-2 rounded-full text-sm font-semibold no-underline tap-target"
                style={{
                    background: 'rgba(245,158,11,0.15)',
                    border: '1.5px solid rgba(245,158,11,0.4)',
                    color: '#fbbf24',
                    padding: '0.75rem 1.75rem',
                }}
            >
                ← Back to ClarkRide
            </Link>
        </div>
    );
}
