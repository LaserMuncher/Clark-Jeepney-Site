import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';

// Fix Leaflet's default icon paths issue in Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Create a custom numbered marker icon
export const createNumberedIcon = (number, colorHex) => {
    return L.divIcon({
        className: 'custom-div-icon',
        html: `
      <div style="
        background-color: ${colorHex};
        width: 28px;
        height: 28px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        border: 2px solid white;
        box-shadow: 0 2px 8px rgba(0,0,0,0.5);
      ">
        <span class="stop-marker-label">${number}</span>
      </div>
      <div style="
        width: 0;
        height: 0;
        border-left: 6px solid transparent;
        border-right: 6px solid transparent;
        border-top: 8px solid ${colorHex};
        margin: -2px auto 0;
      "></div>
    `,
        iconSize: [28, 36],
        iconAnchor: [14, 36],
        popupAnchor: [0, -36],
    });
};

// Create a pulsating blue dot for user GPS location
export const createUserIcon = () => {
    return L.divIcon({
        className: 'user-gps-marker',
        html: `
      <div style="position: relative; width: 24px; height: 24px; display: flex; align-items: center; justify-content: center;">
        <div style="
          position: absolute;
          width: 100%; height: 100%;
          background-color: #3B82F6;
          border-radius: 50%;
          animation: pulse-ring 2s cubic-bezier(0.215, 0.61, 0.355, 1) infinite;
        "></div>
        <div style="
          width: 14px; height: 14px;
          background-color: #2563EB;
          border: 2px solid white;
          border-radius: 50%;
          box-shadow: 0 2px 4px rgba(0,0,0,0.3);
          position: relative;
          z-index: 2;
        "></div>
      </div>
    `,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
        popupAnchor: [0, -12],
    });
};

// Component to dynamically fit map bounds to stops
export function MapPanner({ stops, userLocation }) {
    const map = useMap();

    useEffect(() => {
        if (!stops || stops.length === 0) return;

        const points = stops.map(s => [s.lat, s.lng]);
        if (userLocation) {
            points.push([userLocation.lat, userLocation.lng]);
        }

        const bounds = L.latLngBounds(points);
        map.fitBounds(bounds, { padding: [40, 40], maxZoom: 16 });
    }, [map, stops, userLocation]);

    return null;
}
