# ClarkRide — Your Guide to Clark Jeep Routes

A mobile-friendly, PWA-enabled web application for commuters inside Clark, Pampanga. It allows passengers to select a jeepney color to see the route, stops marked on an interactive map, and calculate estimated fares. It also includes optional GPS nearest-stop detection.

Built with React, Vite, Tailwind CSS, Leaflet, and Supabase.

---

## 🚀 Setup & Local Development

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Database Setup (Supabase)**
   - Create a new project at [Supabase](https://supabase.com/).
   - Go to the **SQL Editor** in your Supabase dashboard.
   - Run the contents of `supabase/schema.sql` to create tables and Row Level Security (RLS) policies.
   - Run the contents of `supabase/seed.sql` to populate placeholder routes, stops, and fares data.

3. **Environment Variables**
   - Copy `.env.example` to `.env`:
     ```bash
     cp .env.example .env
     ```
   - Fill in your `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` from your Supabase project settings (Project Settings -> API).
   - Get a free map tile key from [MapTiler](https://www.maptiler.com/) and add it to `VITE_MAPTILER_KEY`. (If omitted, the app will fallback to OpenStreetMap default tiles).

4. **Run the Dev Server**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser. Use mobile responsive mode (F12 device toolbar) to test the UI.

---

## 🌐 Deployment Pipeline (Cloudflare Pages)

Deploying to Cloudflare Pages is completely free and fast for Vite static sites.

1. Publish this repository to GitHub.
2. Go to your [Cloudflare Dashboard](https://dash.cloudflare.com) -> **Workers & Pages** -> **Create Application** -> **Pages** -> **Connect to Git**.
3. Select your GitHub repository.
4. Set the **Build settings**:
   - Framework preset: `Vite` (or `None`)
   - Build command: `npm run build`
   - Build output directory: `dist`
5. Set your **Environment Variables** securely in Cloudflare:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_MAPTILER_KEY`
6. Click **Save and Deploy**. Your app will automatically rebuild on every pushed commit.

> *Note: A `public/_redirects` file is already included to ensure React Router handles SPA routing properly on Cloudflare Pages.*

---

## ✏️ Editing Map & Stop Data

The seed data currently uses approximate placeholders for the routes and coordinates. When you are ready to map out the real stops:

1. You can manually delete the rows in your Supabase database and insert the real coordinates.
2. Alternatively, modify `supabase/seed.sql` using coordinates from Google Maps, then re-run the script in your Supabase SQL editor.
3. Once real data is available, the Route Map polyline and stop lists will automatically adjust to fit the bounds of your coordinates.
