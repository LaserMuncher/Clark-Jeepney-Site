# ClarkRide — Project Context and Architecture

This document provides a comprehensive report on the "ClarkRide" web application, detailing how it is structured, the technology stack it uses, and how it was built from scratch. It is intended to help other AI assistants or new developers quickly understand the repository and continue building features.

## 📌 Project Overview
ClarkRide is a responsive, web-based application (with PWA capabilities) designed to help commuters navigate jeepney routes within Clark, Pampanga. It allows users to:
1. View available jeepney routes (differentiated by color).
2. See the route path and specific stops on an interactive map.
3. Use their device's GPS to find the nearest stop on the selected route.
4. Calculate estimated fares between any two stops on a route.

## 🛠 Technology Stack
The application was built from scratch leveraging modern web development tools:
- **Frontend Framework:** React 19 + Vite.
- **Styling:** Tailwind CSS (v4) with some custom global styles in `index.css`.
- **Routing:** React Router v7 (`react-router-dom`).
- **Mapping:** Leaflet & React-Leaflet for interactive maps, using MapTiler for custom map tiles (falling back to OpenStreetMap).
- **Backend / Database:** Supabase (PostgreSQL). Used for data storage and fetching via the `@supabase/supabase-js` client.
- **PWA:** Managed via `vite-plugin-pwa` for offline capabilities and installability.

## 📂 File Structure Highlights

```text
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── FareCalculator.jsx # Calculates pricing between two selected stops
│   │   ├── RouteMap.jsx       # Renders the Leaflet map, polylines, and markers
│   │   └── StopsList.jsx      # Renders the vertical timeline of stops
│   ├── lib/
│   │   ├── geo.js             # Utility functions (e.g., finding nearest stop via Haversine formula)
│   │   └── supabaseClient.js  # Supabase client initialization
│   ├── pages/
│   │   ├── Landing.jsx        # Home page showing available routes
│   │   ├── Route.jsx          # Main application page for a selected route (Map + Stops + Fares)
│   │   └── NotFound.jsx       # 404 Error page
│   ├── App.jsx                # React Router setup
│   └── main.jsx               # React entry point
├── supabase/
│   ├── schema.sql             # SQL definitions for tables and RLS policies
│   └── seed.sql               # Starter data for routes, stops, and fares
├── .env / .env.example        # Environment variables (Supabase URL, Anon Key, MapTiler Key)
└── vite.config.js             # Vite configuration, including PWA setup
```

## 🗄️ Database Schema (Supabase)
The backend relies on three primary tables, connected by foreign keys:

1. **`routes`**: Defines a jeepney route.
   - Key fields: `color_slug` (e.g., 'gold'), `display_name`, `hex_color`.
2. **`stops`**: Represents a physical location where the jeepney stops.
   - Key fields: `route_id`, `stop_order` (the sequence of the stop), `lat`, `lng`, `name`.
3. **`fares`**: A matrix-like table for calculating the cost between stops.
   - Key fields: `route_id`, `from_stop_order`, `to_stop_order`, `price_php`.
   - *Note:* Fares are strictly stored in one direction (`to_stop_order > from_stop_order`). The application logic assumes fares are identical in reverse.

**Security:** Row Level Security (RLS) is enabled, allowing public read-only access (`SELECT`) to these tables. All data mutation must be done via the Supabase dashboard or an authenticated admin script, keeping the client safe.

## 🚀 Application Flow

1. **Initialization (`Landing.jsx`)**
   - On load, the app fetches all active routes from the `routes` table in Supabase.
   - The user selects a route card, navigating to `/route/:slug` (e.g., `/route/gold`).

2. **Route Dashboard (`Route.jsx`)**
   - The component reads the `:slug` from the URL.
   - It executes three parallel-ish queries to Supabase to fetch: the Route details, the Stops, and the Fares.
   - A "Use GPS" toggle activates the `navigator.geolocation.watchPosition` API. If enabled, it continually calculates the user's nearest stop using the `findNearestStop` utility in `lib/geo.js`.
   - The layout is split: a sticky header, an interactive `<RouteMap />` at the top, a scrolling `<StopsList />` below it, and a sticky `<FareCalculator />` at the bottom.

3. **Interactivity**
   - **Map:** Users can pan/zoom the map. The map auto-fits to the bounds of the route polyline.
   - **Fares:** In the `FareCalculator`, users pick a "From" stop and a "To" stop. The app looks up the exact fare from the `fares` state (handling both forward and backward travel gracefully).

## 💡 Notes for Future AI/Developers
- **Mock Data:** The `supabase/seed.sql` contains placeholder coordinates. For real-world usage, the database needs to be updated with accurate GPS coordinates.
- **Stateless Fare Calculation:** The fare system assumes a flat pricing struct from Point A to Point B. If a minimum base fare + per kilometer logic is ever needed, the `fares` table approach might need to be refactored into a `base_fare` and distance calculation.
- **Missing Features:** Features like marking stops as "Accomplished" or providing user trip reports do not currently exist and would require state manipulation inside `Route.jsx`.
