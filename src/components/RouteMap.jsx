import { MapContainer, TileLayer, Polyline, Marker, Popup } from 'react-leaflet';
import { createNumberedIcon, createUserIcon, MapPanner } from './MapIcons';

export default function RouteMap({ route, stops, userLocation }) {
    if (!route || !stops || stops.length === 0) {
        return (
            <div className="shimmer" style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Loading map...</p>
            </div>
        );
    }

    // Get Maptiler key from env. Fallback to OSM if missing.
    const mapTilerKey = import.meta.env.VITE_MAPTILER_KEY;
    const tileUrl = mapTilerKey
        ? `https://api.maptiler.com/maps/streets-v2-dark/{z}/{x}/{y}.png?key=${mapTilerKey}`
        : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

    const attribution = mapTilerKey
        ? '<a href="https://www.maptiler.com/copyright/" target="_blank">&copy; MapTiler</a> <a href="https://www.openstreetmap.org/copyright" target="_blank">&copy; OpenStreetMap contributors</a>'
        : '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

    const polylinePositions = stops.map((s) => [s.lat, s.lng]);

    return (
        <div style={{ width: '100%', height: '100%', position: 'relative', zIndex: 1 }}>
            <MapContainer
                center={[15.1845, 120.5392]} // Default Clark center
                zoom={13}
                style={{ width: '100%', height: '100%' }}
                zoomControl={false}
            >
                <TileLayer url={tileUrl} attribution={attribution} />

                {/* Route Line */}
                <Polyline
                    positions={polylinePositions}
                    pathOptions={{ color: route.hex_color, weight: 5, opacity: 0.8 }}
                />

                {/* Stop Markers */}
                {stops.map((stop) => (
                    <Marker
                        key={stop.id}
                        position={[stop.lat, stop.lng]}
                        icon={createNumberedIcon(stop.stop_order, route.hex_color)}
                    >
                        <Popup>
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase' }}>
                                    Stop {stop.stop_order}
                                </div>
                                <div style={{ fontSize: '1.05rem', fontWeight: 700, margin: '2px 0 6px', color: '#f1f5f9' }}>
                                    {stop.name}
                                </div>
                                {stop.landmark && (
                                    <div style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>
                                        {stop.landmark}
                                    </div>
                                )}
                            </div>
                        </Popup>
                    </Marker>
                ))}

                {/* User GPS Marker */}
                {userLocation && (
                    <Marker
                        position={[userLocation.lat, userLocation.lng]}
                        icon={createUserIcon()}
                    >
                        <Popup>
                            <div style={{ fontWeight: 600, color: '#f1f5f9' }}>You are here</div>
                        </Popup>
                    </Marker>
                )}

                {/* Auto pan/zoom to fit route */}
                <MapPanner stops={stops} userLocation={userLocation} />
            </MapContainer>

            {/* Fade overlay at bottom of map */}
            <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0, height: '40px',
                background: 'linear-gradient(to top, #0f172a 0%, transparent 100%)',
                pointerEvents: 'none', zIndex: 1000,
            }} />
        </div>
    );
}
