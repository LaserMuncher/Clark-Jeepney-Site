import { useState, useEffect } from 'react';

export default function FareCalculator({ stops, fares, routeColor }) {
    const [fromStop, setFromStop] = useState('');
    const [toStop, setToStop] = useState('');
    const [calculatedFare, setCalculatedFare] = useState(null);

    // Set defaults when stops load
    useEffect(() => {
        if (stops && stops.length > 1 && !fromStop && !toStop) {
            setFromStop(stops[0].id);
            setToStop(stops[1].id);
        }
    }, [stops, fromStop, toStop]);

    // Calculate fare whenever inputs change
    useEffect(() => {
        if (!fromStop || !toStop || fromStop === toStop || !stops || !fares) {
            setCalculatedFare(null);
            return;
        }

        const fromOrder = stops.find(s => s.id === fromStop)?.stop_order;
        const toOrder = stops.find(s => s.id === toStop)?.stop_order;

        if (!fromOrder || !toOrder) return;

        // Fares are directional: smaller order to larger order
        const minOrder = Math.min(fromOrder, toOrder);
        const maxOrder = Math.max(fromOrder, toOrder);

        // Look up exact fare row
        const fareRow = fares.find(
            f => f.from_stop_order === minOrder && f.to_stop_order === maxOrder
        );

        if (fareRow) {
            setCalculatedFare(Number(fareRow.price_php));
        } else {
            // Fallback calculation: ₱12 base + ₱2 per additional stop
            const diff = maxOrder - minOrder;
            const fallbackFare = 12 + Math.max(0, diff - 1) * 2;
            setCalculatedFare(fallbackFare);
        }
    }, [fromStop, toStop, stops, fares]);

    const handleSwap = () => {
        setFromStop(toStop);
        setToStop(fromStop);
    };

    if (!stops || stops.length < 2) return null;

    return (
        <div style={{
            background: '#162032',
            borderTop: '1px solid #1e293b',
            padding: '1.5rem',
            position: 'relative',
        }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, margin: '0 0 1rem', color: '#f1f5f9' }}>
                Fare Calculator
            </h3>

            <div style={{
                background: '#1e293b',
                border: '1px solid #334155',
                borderRadius: '16px',
                padding: '1.25rem',
                display: 'flex', flexDirection: 'column', gap: '1rem',
            }}>

                {/* Dropdowns */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', position: 'relative' }}>
                    <div>
                        <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#94a3b8', marginBottom: '0.2rem', textTransform: 'uppercase' }}>From</label>
                        <select
                            value={fromStop}
                            onChange={(e) => setFromStop(e.target.value)}
                            style={{
                                width: '100%', padding: '0.75rem 1rem',
                                background: '#0f172a', border: '1px solid #334155',
                                color: '#f1f5f9', borderRadius: '10px', fontSize: '0.9rem',
                                appearance: 'none', outline: 'none',
                            }}
                        >
                            {stops.map(s => (
                                <option key={`from-${s.id}`} value={s.id}>{s.stop_order}. {s.name}</option>
                            ))}
                        </select>
                    </div>

                    {/* Swap Button */}
                    <button
                        onClick={handleSwap}
                        aria-label="Swap stops"
                        style={{
                            position: 'absolute', top: '50%', right: '1rem',
                            transform: 'translateY(-50%)', zIndex: 10,
                            background: '#334155', border: 'none', borderRadius: '50%',
                            width: '32px', height: '32px',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: '#f1f5f9', cursor: 'pointer',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
                        }}
                    >
                        <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                        </svg>
                    </button>

                    <div>
                        <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#94a3b8', marginBottom: '0.2rem', textTransform: 'uppercase' }}>To</label>
                        <select
                            value={toStop}
                            onChange={(e) => setToStop(e.target.value)}
                            style={{
                                width: '100%', padding: '0.75rem 1rem',
                                background: '#0f172a', border: '1px solid #334155',
                                color: '#f1f5f9', borderRadius: '10px', fontSize: '0.9rem',
                                appearance: 'none', outline: 'none',
                            }}
                        >
                            {stops.map(s => (
                                <option key={`to-${s.id}`} value={s.id}>{s.stop_order}. {s.name}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Result */}
                <div style={{
                    marginTop: '0.5rem', paddingTop: '1rem',
                    borderTop: '1px dashed #334155',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                }}>
                    <div>
                        <p style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase' }}>
                            Estimated Fare
                        </p>
                        {fromStop === toStop ? (
                            <p style={{ color: '#ef4444', fontSize: '0.85rem', marginTop: '0.2rem' }}>
                                Please select different stops.
                            </p>
                        ) : (
                            <p style={{ fontSize: '0.7rem', color: '#64748b', marginTop: '0.2rem' }}>
                                Standard discount applies for PWD/Student/Senior.
                            </p>
                        )}
                    </div>

                    <div className="fare-result" key={calculatedFare}>
                        {calculatedFare !== null && fromStop !== toStop ? (
                            <span style={{
                                fontSize: '1.75rem', fontWeight: 900,
                                color: routeColor, textShadow: `0 0 20px ${routeColor}40`,
                            }}>
                                ₱{calculatedFare.toFixed(2)}
                            </span>
                        ) : (
                            <span style={{ fontSize: '1.75rem', fontWeight: 900, color: '#475569' }}>
                                --
                            </span>
                        )}
                    </div>
                </div>

            </div>

            {/* Quick Hints */}
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', justifyContent: 'center' }}>
                <span style={{ fontSize: '0.75rem', color: '#64748b', background: '#0f172a', padding: '0.4rem 0.8rem', borderRadius: '99px' }}>
                    Minimum fare: ₱12.00
                </span>
                <span style={{ fontSize: '0.75rem', color: '#64748b', background: '#0f172a', padding: '0.4rem 0.8rem', borderRadius: '99px' }}>
                    Full route: ₱24.00
                </span>
            </div>
        </div>
    );
}
