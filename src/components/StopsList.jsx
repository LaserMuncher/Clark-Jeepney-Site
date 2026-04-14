export default function StopsList({ stops, routeColor, nearestStopInfo }) {
    if (!stops || stops.length === 0) return null;

    return (
        <div className="stops-scroll" style={{ padding: '0 1.25rem' }}>
            <h3 style={{
                fontSize: '1rem', fontWeight: 700, color: '#f1f5f9',
                margin: '0 0 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem',
            }}>
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Route Stops
            </h3>

            <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                {stops.map((stop, index) => {
                    const isNearest = nearestStopInfo && nearestStopInfo.stop.id === stop.id;
                    const isLast = index === stops.length - 1;

                    return (
                        <div
                            key={stop.id}
                            data-stop-id={stop.id}
                            style={{ display: 'flex', gap: '1rem', position: 'relative', zIndex: 1, alignItems: 'flex-start' }}
                        >
                            {/* Stop Number Bubble + connecting line */}
                            <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                <div style={{
                                    width: '32px', height: '32px', borderRadius: '50%',
                                    background: isNearest ? routeColor : '#1e293b',
                                    border: `2px solid ${isNearest ? '#fff' : routeColor}`,
                                    color: isNearest ? '#fff' : '#f1f5f9',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontSize: '0.875rem', fontWeight: 700,
                                    boxShadow: isNearest ? `0 0 12px ${routeColor}80` : 'none',
                                    transition: 'all 0.3s',
                                }}>
                                    {stop.stop_order}
                                </div>
                                {/* Vertical connector line — grows to fill gap to next stop */}
                                {!isLast && (
                                    <div style={{
                                        width: '2px', flex: 1, minHeight: '12px',
                                        background: '#334155',
                                    }} />
                                )}
                            </div>

                            {/* Stop Info Card */}
                            <div style={{
                                flex: 1, background: '#1e293b', borderRadius: '12px',
                                padding: '0.875rem 1rem', border: `1px solid ${isNearest ? routeColor : '#334155'}`,
                                boxShadow: isNearest ? `0 4px 12px ${routeColor}20` : 'none',
                                transition: 'border-color 0.3s, box-shadow 0.3s',
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
                                    <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: 700, color: '#f1f5f9', lineHeight: 1.2 }}>
                                        {stop.name}
                                    </h4>
                                    {isNearest && (
                                        <span style={{
                                            background: `${routeColor}25`, color: routeColor,
                                            fontSize: '0.65rem', fontWeight: 800, textTransform: 'uppercase',
                                            padding: '0.2rem 0.5rem', borderRadius: '99px', whiteSpace: 'nowrap',
                                        }}>
                                            Nearest · {nearestStopInfo.distanceMetres}m
                                        </span>
                                    )}
                                </div>
                                {stop.landmark && (
                                    <p style={{ margin: '0.3rem 0 0', fontSize: '0.85rem', color: '#94a3b8', lineHeight: 1.4 }}>
                                        {stop.landmark}
                                    </p>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
