import { MapContainer, TileLayer, Polyline, Marker, Popup } from 'react-leaflet';
import { createNumberedIcon, createUserIcon, MapPanner } from './MapIcons';

export default function RouteMap({ route, stops, userLocation }) {
    if (!route || !stops || stops.length === 0) {
        return <div className="shimmer w-full h-full" aria-label="Loading map" />;
    }

    const mapTilerKey = import.meta.env.VITE_MAPTILER_KEY;
    const tileUrl = mapTilerKey
        ? `https://api.maptiler.com/maps/streets-v2-dark/{z}/{x}/{y}.png?key=${mapTilerKey}`
        : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

    const attribution = mapTilerKey
        ? '<a href="https://www.maptiler.com/copyright/" target="_blank">&copy; MapTiler</a> <a href="https://www.openstreetmap.org/copyright" target="_blank">&copy; OpenStreetMap contributors</a>'
        : '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

    const polylinePositions = stops.map((s) => [s.lat, s.lng]);

    return (
        <div className="w-full h-full relative z-[1]">
            <MapContainer
                center={[15.1845, 120.5392]}
                zoom={13}
                style={{ width: '100%', height: '100%' }}
                zoomControl={false}
            >
                <TileLayer url={tileUrl} attribution={attribution} />

                <Polyline
                    positions={polylinePositions}
                    pathOptions={{ color: route.hex_color, weight: 5, opacity: 0.8 }}
                />

                {stops.map((stop) => (
                    <Marker
                        key={stop.id}
                        position={[stop.lat, stop.lng]}
                        icon={createNumberedIcon(stop.stop_order, route.hex_color)}
                    >
                        <Popup>
                            <div className="text-center">
                                <div className="text-xs font-bold uppercase" style={{ color: '#94a3b8' }}>
                                    Stop {stop.stop_order}
                                </div>
                                <div className="text-base font-bold my-0.5" style={{ color: '#f1f5f9' }}>
                                    {stop.name}
                                </div>
                                {stop.landmark && (
                                    <div className="text-sm" style={{ color: '#cbd5e1' }}>
                                        {stop.landmark}
                                    </div>
                                )}
                            </div>
                        </Popup>
                    </Marker>
                ))}

                {userLocation && (
                    <Marker
                        position={[userLocation.lat, userLocation.lng]}
                        icon={createUserIcon()}
                    >
                        <Popup>
                            <div className="font-semibold" style={{ color: '#f1f5f9' }}>You are here</div>
                        </Popup>
                    </Marker>
                )}

                <MapPanner stops={stops} userLocation={userLocation} />
            </MapContainer>

            {/* Fade overlay at bottom of map */}
            <div className="absolute bottom-0 left-0 right-0 h-10 pointer-events-none z-[1000]"
                style={{ background: 'linear-gradient(to top, #0f172a 0%, transparent 100%)' }} />
        </div>
    );
}
