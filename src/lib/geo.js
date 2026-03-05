/**
 * geo.js — Geolocation utilities for ClarkRide
 */

/**
 * Haversine formula: returns distance in metres between two lat/lng points.
 * @param {number} lat1
 * @param {number} lng1
 * @param {number} lat2
 * @param {number} lng2
 * @returns {number} Distance in metres
 */
export function haversineDistance(lat1, lng1, lat2, lng2) {
    const R = 6371000; // Earth radius in metres
    const toRad = (deg) => (deg * Math.PI) / 180;

    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);

    const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;

    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/**
 * Find the nearest stop to the user's GPS location.
 * @param {number} userLat
 * @param {number} userLng
 * @param {Array<{id, name, lat, lng, stop_order}>} stops
 * @returns {{ stop: object, distanceMetres: number } | null}
 */
export function findNearestStop(userLat, userLng, stops) {
    if (!stops || stops.length === 0) return null;

    let nearest = null;
    let minDist = Infinity;

    for (const stop of stops) {
        const dist = haversineDistance(userLat, userLng, stop.lat, stop.lng);
        if (dist < minDist) {
            minDist = dist;
            nearest = stop;
        }
    }

    return { stop: nearest, distanceMetres: Math.round(minDist) };
}
