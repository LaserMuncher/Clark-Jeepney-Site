import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

/* ── Route data (unchanged) ── */
const JEEP_COLORS = [
    {
        slug: 'gold',
        label: 'Gold Jeep',
        hex: '#F59E0B',
        bg: 'rgba(245,158,11,0.12)',
        border: 'rgba(245,158,11,0.35)',
        shadow: 'rgba(245,158,11,0.25)',
        desc: 'SM Clark · Mimosa · Marquee Mall · Airport',
    },
    {
        slug: 'blue',
        label: 'Blue Jeep',
        hex: '#3B82F6',
        bg: 'rgba(59,130,246,0.12)',
        border: 'rgba(59,130,246,0.35)',
        shadow: 'rgba(59,130,246,0.25)',
        desc: 'Fontana · Sports Center · CDC · Airport',
    },
    {
        slug: 'green',
        label: 'Green Jeep',
        hex: '#22C55E',
        bg: 'rgba(34,197,94,0.12)',
        border: 'rgba(34,197,94,0.35)',
        shadow: 'rgba(34,197,94,0.25)',
        desc: 'SEZ Industrial · Expo Grounds · BPO Corridor',
    },
    {
        slug: 'yellow',
        label: 'Yellow Jeep',
        hex: '#EAB308',
        bg: 'rgba(234,179,8,0.12)',
        border: 'rgba(234,179,8,0.35)',
        shadow: 'rgba(234,179,8,0.25)',
        desc: 'Clark Water Park · Gov\'t Center · Schools',
    },
    {
        slug: 'red',
        label: 'Red Jeep',
        hex: '#EF4444',
        bg: 'rgba(239,68,68,0.12)',
        border: 'rgba(239,68,68,0.35)',
        shadow: 'rgba(239,68,68,0.25)',
        desc: 'SM Clark · Marriott · North Housing · Far North',
    },
];

/* ── Inline SVG icons ── */
const Icons = {
    route: (
        <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="6" cy="19" r="3" />
            <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" />
            <circle cx="18" cy="5" r="3" />
        </svg>
    ),
    calculator: (
        <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="4" y="2" width="16" height="20" rx="2" />
            <line x1="8" y1="6" x2="16" y2="6" />
            <line x1="8" y1="10" x2="10" y2="10" />
            <line x1="14" y1="10" x2="16" y2="10" />
            <line x1="8" y1="14" x2="10" y2="14" />
            <line x1="14" y1="14" x2="16" y2="14" />
            <line x1="8" y1="18" x2="10" y2="18" />
            <line x1="14" y1="18" x2="16" y2="18" />
        </svg>
    ),
    gps: (
        <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3" />
            <circle cx="12" cy="12" r="8" />
            <line x1="12" y1="2" x2="12" y2="4" />
            <line x1="12" y1="20" x2="12" y2="22" />
            <line x1="2" y1="12" x2="4" y2="12" />
            <line x1="20" y1="12" x2="22" y2="12" />
        </svg>
    ),
    offline: (
        <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="5" y="2" width="14" height="20" rx="2" />
            <line x1="12" y1="18" x2="12" y2="18.01" strokeWidth="2.5" />
        </svg>
    ),
    download: (
        <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
    ),
};

/* ── Feature data ── */
const FEATURES = [
    { icon: Icons.route, title: 'Route Maps', desc: 'Interactive maps with all stops plotted on real streets.' },
    { icon: Icons.calculator, title: 'Fare Calculator', desc: 'Instant fare estimates between any two stops.' },
    { icon: Icons.gps, title: 'GPS Tracking', desc: 'Find your nearest stop with real-time location.' },
    { icon: Icons.offline, title: 'Works Offline', desc: 'Install as an app. Works without internet.' },
];

/* ── Steps data ── */
const STEPS = [
    { num: '1', title: 'Open ClarkRide', desc: 'Scan the QR code at any jeepney stop or visit ClarkRide in your browser.' },
    { num: '2', title: 'Choose Your Route', desc: 'Select your jeep color to see the interactive map, all stops, and fares.' },
    { num: '3', title: 'Navigate with GPS', desc: 'Enable GPS to find your nearest stop and track your location in real time.' },
];

export default function Landing() {
    const navigate = useNavigate();
    const [deferredPrompt, setDeferredPrompt] = useState(null);

    useEffect(() => {
        const handler = (e) => {
            e.preventDefault();
            setDeferredPrompt(e);
        };
        window.addEventListener('beforeinstallprompt', handler);
        return () => window.removeEventListener('beforeinstallprompt', handler);
    }, []);

    const handleInstall = async () => {
        if (deferredPrompt) {
            deferredPrompt.prompt();
            const { outcome } = await deferredPrompt.userChoice;
            if (outcome === 'accepted') setDeferredPrompt(null);
        }
    };

    return (
        <div className="min-h-dvh" style={{ background: '#0f172a' }}>

            {/* ═══════ HERO ═══════ */}
            <header className="hero-gradient-trust relative overflow-hidden flex flex-col items-center justify-center text-center"
                style={{ padding: '4.5rem 1.5rem 3.5rem', minHeight: '70dvh' }}>

                {/* Decorative glow blobs */}
                <div className="absolute pointer-events-none" style={{
                    top: '-100px', left: '-40px', width: '340px', height: '340px', borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(14,165,233,0.12) 0%, transparent 70%)',
                }} />
                <div className="absolute pointer-events-none" style={{
                    top: '-60px', right: '-60px', width: '300px', height: '300px', borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(20,184,166,0.10) 0%, transparent 70%)',
                }} />

                {/* Jeepney icon */}
                <div className="animate-float text-5xl mb-4" style={{ filter: 'drop-shadow(0 0 24px rgba(14,165,233,0.4))' }}>
                    🚌
                </div>

                {/* Title */}
                <h1 className="font-black tracking-tight"
                    style={{
                        fontSize: 'clamp(2.25rem, 8vw, 3.5rem)',
                        letterSpacing: '-0.03em',
                        background: 'linear-gradient(135deg, #0ea5e9 0%, #14b8a6 40%, #f8fafc 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        lineHeight: 1.1,
                    }}>
                    ClarkRide
                </h1>

                {/* Tagline */}
                <p className="font-medium mt-3 mb-2" style={{ fontSize: '1.05rem', color: '#cbd5e1' }}>
                    Navigate Clark's Jeepney Routes with Confidence
                </p>

                <p className="text-sm mx-auto leading-relaxed mb-8" style={{ color: '#64748b', maxWidth: '380px' }}>
                    Real-time routes, stops, fares, and GPS tracking — all in your browser. Free and works offline.
                </p>

                {/* CTAs */}
                <div className="flex flex-wrap items-center justify-center gap-3">
                    <a href="#routes" className="cta-trust tap-target inline-flex items-center gap-2 text-sm no-underline"
                        style={{ padding: '0.8rem 2rem' }}>
                        Explore Routes
                        <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path d="m6 9 6 6 6-6" />
                        </svg>
                    </a>
                    <a href="#install" className="tap-target inline-flex items-center gap-2 text-sm font-semibold no-underline rounded-full"
                        style={{
                            padding: '0.8rem 1.75rem',
                            background: 'rgba(14,165,233,0.08)',
                            border: '1px solid rgba(14,165,233,0.3)',
                            color: '#0ea5e9',
                        }}>
                        Install App
                    </a>
                </div>
            </header>

            {/* ═══════ FEATURES ═══════ */}
            <div className="glow-divider" />
            <section style={{ padding: '3rem 1.5rem' }}>
                <div className="text-center mb-6">
                    <span className="section-label">Why ClarkRide</span>
                    <h2 className="section-title mt-1">Everything You Need to Commute</h2>
                </div>

                <div className="grid grid-cols-2 gap-3 max-w-[540px] mx-auto" style={{ gridAutoRows: '1fr' }}>
                    {FEATURES.map((f) => (
                        <div key={f.title} className="glass-card text-center" style={{ padding: '1.5rem 1rem' }}>
                            <div className="feature-icon">{f.icon}</div>
                            <h3 className="text-sm font-bold mt-3" style={{ color: '#f1f5f9' }}>{f.title}</h3>
                            <p className="text-xs mt-1.5 leading-relaxed" style={{ color: '#94a3b8' }}>{f.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ═══════ ROUTE OVERVIEW ═══════ */}
            <div className="glow-divider" />
            <section id="routes" style={{ padding: '3rem 1.25rem' }}>
                <div className="text-center mb-6">
                    <span className="section-label">Routes</span>
                    <h2 className="section-title mt-1">Explore Clark Jeep Routes</h2>
                    <p className="section-subtitle mt-2">Tap a route to see the map, stops, and fares</p>
                </div>

                <div className="flex flex-col gap-3 max-w-[520px] mx-auto">
                    {JEEP_COLORS.map((jeep) => (
                        <button
                            key={jeep.slug}
                            id={`jeep-card-${jeep.slug}`}
                            className="glass-card glass-card-interactive jeep-card flex items-center gap-4 w-full text-left"
                            onClick={() => navigate(`/route/${jeep.slug}`)}
                            style={{
                                padding: '1rem 1.25rem',
                                borderColor: jeep.border,
                                boxShadow: `0 4px 24px ${jeep.shadow}, inset 0 1px 0 rgba(255,255,255,0.05)`,
                            }}
                            aria-label={`View ${jeep.label} route`}
                        >
                            {/* Color swatch */}
                            <div className="flex-shrink-0 flex items-center justify-center rounded-2xl text-2xl"
                                style={{
                                    width: '52px', height: '52px',
                                    background: `linear-gradient(135deg, ${jeep.hex}, ${jeep.hex}cc)`,
                                    boxShadow: `0 0 20px ${jeep.shadow}`,
                                }}>
                                🚌
                            </div>

                            <div className="flex-1 min-w-0">
                                <p className="font-bold text-base m-0 leading-tight" style={{ color: jeep.hex }}>
                                    {jeep.label}
                                </p>
                                <p className="text-xs mt-1 leading-snug truncate" style={{ color: '#94a3b8' }}>
                                    {jeep.desc}
                                </p>
                            </div>

                            <svg className="flex-shrink-0" style={{ color: jeep.hex, opacity: 0.6 }}
                                width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                <path d="m9 18 6-6-6-6" />
                            </svg>
                        </button>
                    ))}
                </div>
            </section>

            {/* ═══════ HOW IT WORKS ═══════ */}
            <div className="glow-divider" />
            <section style={{ padding: '3rem 1.5rem', background: '#0b1120' }}>
                <div className="text-center mb-6">
                    <span className="section-label">Get Started</span>
                    <h2 className="section-title mt-1">How It Works</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-[540px] mx-auto">
                    {STEPS.map((s) => (
                        <div key={s.num} className="glass-card flex items-start gap-4" style={{ padding: '1.25rem' }}>
                            <div className="step-number">{s.num}</div>
                            <div className="flex-1">
                                <h3 className="text-sm font-bold" style={{ color: '#f1f5f9' }}>{s.title}</h3>
                                <p className="text-xs mt-1 leading-relaxed" style={{ color: '#94a3b8' }}>{s.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ═══════ INSTALL CTA ═══════ */}
            <div className="glow-divider" />
            <section id="install" style={{ padding: '3rem 1.5rem' }}>
                <div className="glass-card text-center max-w-[480px] mx-auto" style={{ padding: '2.5rem 2rem' }}>
                    <div className="feature-icon mx-auto" style={{ width: '56px', height: '56px', borderRadius: '18px' }}>
                        {Icons.download}
                    </div>
                    <h2 className="text-xl font-bold mt-4" style={{ color: '#f1f5f9' }}>Install ClarkRide</h2>
                    <p className="text-sm mt-2 leading-relaxed mx-auto" style={{ color: '#94a3b8', maxWidth: '300px' }}>
                        Add to your home screen for instant access. Works offline after first visit.
                    </p>
                    <p className="text-xs mt-1" style={{ color: '#475569' }}>No app store needed. Free forever.</p>

                    {deferredPrompt ? (
                        <button onClick={handleInstall}
                            className="cta-trust tap-target mt-6 text-sm"
                            style={{ padding: '0.75rem 2rem' }}>
                            Install Web App
                        </button>
                    ) : (
                        <p className="text-xs mt-5 font-medium" style={{ color: '#64748b' }}>
                            Open in your mobile browser and tap "Add to Home Screen" to install.
                        </p>
                    )}
                </div>
            </section>

            {/* ═══════ FOOTER ═══════ */}
            <div className="glow-divider" />
            <footer className="text-center" style={{ padding: '2rem 1.5rem' }}>
                <p className="text-sm font-semibold" style={{ color: '#e2e8f0' }}>ClarkRide</p>
                <p className="text-xs mt-1" style={{ color: '#64748b' }}>
                    Your guide to jeepney routes in Clark, Pampanga
                </p>
                <p className="text-xs mt-4" style={{ color: '#334155' }}>
                    Route data is for guidance only. Verify fares with your driver.
                </p>
            </footer>
        </div>
    );
}
