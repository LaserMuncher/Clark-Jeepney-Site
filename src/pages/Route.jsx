import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';
import { findNearestStop } from '../lib/geo';
import RouteMap from '../components/RouteMap';
import StopsList from '../components/StopsList';
import FareCalculator from '../components/FareCalculator';

export default function Route() {
    const { slug } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [route, setRoute] = useState(null);
    const [stops, setStops] = useState([]);
    const [fares, setFares] = useState([]);

    const [gpsEnabled, setGpsEnabled] = useState(false);
    const [gpsError, setGpsError] = useState(null);
    const [userLocation, setUserLocation] = useState(null);
    const [nearestStopInfo, setNearestStopInfo] = useState(null);

    const stopsListRef = useRef(null);

    // 1. Fetch data on mount
    useEffect(() => {
        async function fetchRouteData() {
            try {
                setLoading(true);

                const { data: routeData, error: routeError } = await supabase
                    .from('routes')
                    .select('*')
                    .eq('color_slug', slug)
                    .single();

                if (routeError || !routeData) {
                    console.error('Route fetch error:', routeError);
                    navigate('/not-found', { replace: true });
                    return;
                }
                setRoute(routeData);

                const { data: stopsData, error: stopsError } = await supabase
                    .from('stops')
                    .select('*')
                    .eq('route_id', routeData.id)
                    .order('stop_order', { ascending: true });

                if (!stopsError && stopsData) {
                    setStops(stopsData);
                }

                const { data: faresData, error: faresError } = await supabase
                    .from('fares')
                    .select('*')
                    .eq('route_id', routeData.id);

                if (!faresError && faresData) {
                    setFares(faresData);
                }

            } catch (err) {
                console.error('Unexpected error fetching route:', err);
            } finally {
                setLoading(false);
            }
        }

        fetchRouteData();
    }, [slug, navigate]);

    // 2. Handle GPS
    useEffect(() => {
        let watchId;

        if (gpsEnabled && 'geolocation' in navigator) {
            setGpsError(null);
            watchId = navigator.geolocation.watchPosition(
                (position) => {
                    const lat = position.coords.latitude;
                    const lng = position.coords.longitude;
                    setUserLocation({ lat, lng });
                    setGpsError(null);

                    if (stops.length > 0) {
                        const nearest = findNearestStop(lat, lng, stops);
                        setNearestStopInfo(nearest);
                    }
                },
                (error) => {
                    console.warn('GPS error:', error);
                    if (error.code === 1) {
                        setGpsError('Location permission denied');
                    } else if (error.code === 2) {
                        setGpsError('Location unavailable');
                    } else {
                        setGpsError('Location timed out');
                    }
                },
                { enableHighAccuracy: true, maximumAge: 10000, timeout: 5000 }
            );
        } else {
            setUserLocation(null);
            setNearestStopInfo(null);
            setGpsError(null);
        }

        return () => {
            if (watchId !== undefined) {
                navigator.geolocation.clearWatch(watchId);
            }
        };
    }, [gpsEnabled, stops]);

    // 3. Auto-scroll to nearest stop
    useEffect(() => {
        if (nearestStopInfo && stopsListRef.current) {
            const el = stopsListRef.current.querySelector(`[data-stop-id="${nearestStopInfo.stop.id}"]`);
            if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    }, [nearestStopInfo?.stop?.id]);

    const toggleGps = () => {
        setGpsEnabled(!gpsEnabled);
    };

    // Loading skeleton
    if (loading) {
        return (
            <div style={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column', background: '#0f172a' }}>
                <header style={{ padding: '1rem', background: '#1e293b', borderBottom: '1px solid #334155' }}>
                    <div className="shimmer" style={{ width: '120px', height: '24px', borderRadius: '4px' }} />
                </header>
                <div className="shimmer" style={{ height: '40vh', width: '100%' }} />
                <div style={{ padding: '2rem' }}>
                    <div className="shimmer" style={{ width: '100%', height: '60px', borderRadius: '8px', marginBottom: '1rem' }} />
                    <div className="shimmer" style={{ width: '100%', height: '60px', borderRadius: '8px' }} />
                </div>
            </div>
        );
    }

    if (!route) return null;

    return (
        <div style={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column', background: '#0f172a' }}>

            {/* Header */}
            <header style={{
                position: 'sticky', top: 0, zIndex: 50,
                background: 'rgba(15, 23, 42, 0.85)', backdropFilter: 'blur(12px)',
                borderBottom: `2px solid ${route.hex_color}80`,
                padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                boxShadow: `0 4px 20px ${route.hex_color}15`,
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <button
                        onClick={() => navigate('/')}
                        className="tap-target"
                        style={{
                            background: 'transparent', border: 'none', color: '#f1f5f9', cursor: 'pointer',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            width: '36px', height: '36px', borderRadius: '50%',
                        }}
                        aria-label="Back home"
                    >
                        <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <div>
                        <h1 style={{ fontSize: '1.1rem', fontWeight: 800, color: route.hex_color, margin: 0, lineHeight: 1 }}>
                            {route.display_name}
                        </h1>
                        <p style={{ fontSize: '0.7rem', color: '#94a3b8', margin: '0.2rem 0 0' }}>ClarkRide Route</p>
                    </div>
                </div>

                {/* GPS Toggle */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.2rem' }}>
                    <button
                        onClick={toggleGps}
                        className="tap-target"
                        style={{
                            display: 'flex', alignItems: 'center', gap: '0.4rem',
                            background: gpsEnabled
                                ? gpsError ? 'rgba(239,68,68,0.15)' : '#1e293b'
                                : 'transparent',
                            border: `1px solid ${gpsEnabled
                                ? gpsError ? '#ef4444' : '#3b82f6'
                                : '#334155'}`,
                            color: gpsEnabled
                                ? gpsError ? '#f87171' : '#60a5fa'
                                : '#94a3b8',
                            padding: '0.4rem 0.75rem', borderRadius: '99px',
                            fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer',
                            transition: 'all 0.2s',
                        }}
                    >
                        <svg width="14" height="14" fill={gpsEnabled ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {gpsEnabled ? (gpsError ? 'Error' : 'GPS On') : 'Use GPS'}
                    </button>
                    {gpsError && gpsEnabled && (
                        <span style={{ fontSize: '0.6rem', color: '#f87171', maxWidth: '140px', textAlign: 'right', lineHeight: 1.2 }}>
                            {gpsError}
                        </span>
                    )}
                </div>
            </header>

            {/* Map Section */}
            <section style={{ height: '40vh', minHeight: '300px', width: '100%', position: 'relative', borderBottom: '1px solid #1e293b' }}>
                <RouteMap route={route} stops={stops} userLocation={userLocation} />
            </section>

            {/* Main Content Area */}
            <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>

                {/* Info Banner */}
                <div style={{ padding: '1.25rem' }}>
                    <p style={{ fontSize: '0.9rem', color: '#cbd5e1', lineHeight: 1.5 }}>
                        {route.description}
                    </p>
                </div>

                {/* Stops List */}
                <div ref={stopsListRef} style={{ flex: 1, paddingBottom: '2rem' }}>
                    <StopsList
                        stops={stops}
                        routeColor={route.hex_color}
                        nearestStopInfo={nearestStopInfo}
                    />
                </div>

                {/* Fare Calculator (Sticky Bottom) */}
                <div style={{ position: 'sticky', bottom: 0, zIndex: 40, boxShadow: '0 -10px 30px rgba(0,0,0,0.5)' }}>
                    <FareCalculator stops={stops} fares={fares} routeColor={route.hex_color} />
                </div>

            </main>
        </div>
    );
}
