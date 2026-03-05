import { useNavigate } from 'react-router-dom';

const JEEP_COLORS = [
    {
        slug: 'gold',
        label: 'Gold Jeep',
        hex: '#F59E0B',
        bg: 'rgba(245,158,11,0.12)',
        border: 'rgba(245,158,11,0.35)',
        shadow: 'rgba(245,158,11,0.25)',
        desc: 'SM Clark · Mimosa · Marquee Mall · Airport',
        emoji: '🟡',
    },
    {
        slug: 'blue',
        label: 'Blue Jeep',
        hex: '#3B82F6',
        bg: 'rgba(59,130,246,0.12)',
        border: 'rgba(59,130,246,0.35)',
        shadow: 'rgba(59,130,246,0.25)',
        desc: 'Fontana · Sports Center · CDC · Airport',
        emoji: '🔵',
    },
    {
        slug: 'green',
        label: 'Green Jeep',
        hex: '#22C55E',
        bg: 'rgba(34,197,94,0.12)',
        border: 'rgba(34,197,94,0.35)',
        shadow: 'rgba(34,197,94,0.25)',
        desc: 'SEZ Industrial · Expo Grounds · BPO Corridor',
        emoji: '🟢',
    },
    {
        slug: 'yellow',
        label: 'Yellow Jeep',
        hex: '#EAB308',
        bg: 'rgba(234,179,8,0.12)',
        border: 'rgba(234,179,8,0.35)',
        shadow: 'rgba(234,179,8,0.25)',
        desc: 'Clark Water Park · Gov\'t Center · Schools',
        emoji: '🟡',
    },
    {
        slug: 'red',
        label: 'Red Jeep',
        hex: '#EF4444',
        bg: 'rgba(239,68,68,0.12)',
        border: 'rgba(239,68,68,0.35)',
        shadow: 'rgba(239,68,68,0.25)',
        desc: 'SM Clark · Marriott · North Housing · Far North',
        emoji: '🔴',
    },
];

export default function Landing() {
    const navigate = useNavigate();

    return (
        <div style={{ minHeight: '100dvh', background: '#0f172a' }}>

            {/* ── Hero ── */}
            <header className="hero-gradient" style={{
                padding: '3rem 1.5rem 2.5rem',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden',
            }}>
                {/* Decorative glow blobs */}
                <div style={{
                    position: 'absolute', top: '-60px', left: '50%', transform: 'translateX(-50%)',
                    width: '320px', height: '320px', borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(245,158,11,0.12) 0%, transparent 70%)',
                    pointerEvents: 'none',
                }} />

                {/* Jeepney icon */}
                <div style={{
                    fontSize: '3.5rem', marginBottom: '0.75rem',
                    filter: 'drop-shadow(0 0 20px rgba(245,158,11,0.4))',
                }}>🚌</div>

                <h1 style={{
                    fontSize: 'clamp(2rem, 7vw, 3rem)',
                    fontWeight: '900',
                    letterSpacing: '-0.02em',
                    background: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 40%, #f8fafc 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    marginBottom: '0.4rem',
                    lineHeight: 1.1,
                }}>ClarkRide</h1>

                <p style={{
                    fontSize: '1.05rem',
                    color: '#94a3b8',
                    fontWeight: 500,
                    marginBottom: '1rem',
                }}>Your Guide to Clark Jeep Routes</p>

                <p style={{
                    fontSize: '0.9rem',
                    color: '#64748b',
                    maxWidth: '340px',
                    margin: '0 auto 1.5rem',
                    lineHeight: 1.6,
                }}>
                    Find jeep routes, stops, and fares inside Clark.
                    <br />Select your jeep color to start navigating.
                </p>

                {/* Scroll cue */}
                <a href="#select" style={{
                    display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                    background: 'rgba(245,158,11,0.15)',
                    border: '1px solid rgba(245,158,11,0.4)',
                    color: '#fbbf24',
                    padding: '0.6rem 1.4rem',
                    borderRadius: '99px',
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                    transition: 'background 0.2s',
                }}>
                    Select your jeep color ↓
                </a>
            </header>

            {/* ── How to Use ── */}
            <section style={{
                padding: '2rem 1.5rem',
                background: '#162032',
                borderTop: '1px solid #1e293b',
                borderBottom: '1px solid #1e293b',
            }}>
                <h2 style={{ fontSize: '1rem', fontWeight: 700, color: '#f1f5f9', marginBottom: '1.25rem', textAlign: 'center' }}>
                    How to Use
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '400px', margin: '0 auto' }}>
                    {[
                        { icon: '📱', step: '1', text: 'Scan the QR code at any jeepney stop or open ClarkRide.' },
                        { icon: '🎨', step: '2', text: 'Tap your jeep color to see the route, stops, and fares.' },
                        { icon: '📍', step: '3', text: 'Optionally enable GPS to find your nearest stop.' },
                    ].map(({ icon, step, text }) => (
                        <div key={step} style={{
                            display: 'flex', alignItems: 'flex-start', gap: '1rem',
                            background: '#1e293b',
                            borderRadius: '12px',
                            padding: '0.875rem 1rem',
                            border: '1px solid #334155',
                        }}>
                            <span style={{ fontSize: '1.5rem', lineHeight: 1 }}>{icon}</span>
                            <div>
                                <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Step {step}</span>
                                <p style={{ fontSize: '0.875rem', color: '#94a3b8', marginTop: '0.2rem', lineHeight: 1.5 }}>{text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── Jeep Color Selector ── */}
            <section id="select" style={{ padding: '2rem 1.25rem 3rem' }}>
                <h2 style={{
                    fontSize: '1.05rem', fontWeight: 700,
                    color: '#f1f5f9', textAlign: 'center',
                    marginBottom: '0.4rem',
                }}>Select Your Jeep Color</h2>
                <p style={{ fontSize: '0.8rem', color: '#64748b', textAlign: 'center', marginBottom: '1.5rem' }}>
                    Tap a card to see route, stops, and fares
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem', maxWidth: '480px', margin: '0 auto' }}>
                    {JEEP_COLORS.map((jeep) => (
                        <button
                            key={jeep.slug}
                            id={`jeep-card-${jeep.slug}`}
                            className="jeep-card"
                            onClick={() => navigate(`/route/${jeep.slug}`)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '1rem',
                                width: '100%',
                                padding: '1rem 1.25rem',
                                background: jeep.bg,
                                border: `1.5px solid ${jeep.border}`,
                                borderRadius: '16px',
                                cursor: 'pointer',
                                boxShadow: `0 4px 20px ${jeep.shadow}`,
                                textAlign: 'left',
                            }}
                            aria-label={`View ${jeep.label} route`}
                        >
                            {/* Color swatch */}
                            <div style={{
                                width: '52px', height: '52px', borderRadius: '12px',
                                background: `linear-gradient(135deg, ${jeep.hex}, ${jeep.hex}cc)`,
                                flexShrink: 0,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: '1.6rem',
                                boxShadow: `0 0 16px ${jeep.shadow}`,
                            }}>
                                🚌
                            </div>

                            <div style={{ flex: 1, minWidth: 0 }}>
                                <p style={{
                                    fontWeight: 700, fontSize: '1.05rem',
                                    color: jeep.hex, margin: 0, lineHeight: 1.2,
                                }}>{jeep.label}</p>
                                <p style={{
                                    fontSize: '0.78rem', color: '#64748b',
                                    marginTop: '0.25rem', lineHeight: 1.4,
                                    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                                }}>{jeep.desc}</p>
                            </div>

                            <svg style={{ flexShrink: 0, color: jeep.hex, opacity: 0.7 }}
                                width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                <path d="m9 18 6-6-6-6" />
                            </svg>
                        </button>
                    ))}
                </div>
            </section>

            {/* ── Footer ── */}
            <footer style={{
                padding: '1.5rem',
                textAlign: 'center',
                borderTop: '1px solid #1e293b',
            }}>
                <p style={{ fontSize: '0.75rem', color: '#475569' }}>
                    ClarkRide · For commuters inside Clark, Pampanga
                </p>
                <p style={{ fontSize: '0.7rem', color: '#334155', marginTop: '0.25rem' }}>
                    Route data is for guidance only. Verify fares with your driver.
                </p>
            </footer>
        </div>
    );
}
