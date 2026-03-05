-- =============================================================
-- ClarkRide — Supabase Schema
-- Run this in Supabase SQL Editor to create tables + RLS
-- =============================================================

-- Enable UUID generation
create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------
-- Table: routes
-- ---------------------------------------------------------------
create table if not exists routes (
  id           uuid primary key default gen_random_uuid(),
  color_slug   text unique not null,   -- gold | blue | green | yellow | red
  display_name text not null,           -- "Gold Jeep"
  description  text,
  hex_color    text not null default '#FFD700',  -- for UI accents
  active       boolean not null default true,
  created_at   timestamptz default now()
);

-- ---------------------------------------------------------------
-- Table: stops
-- ---------------------------------------------------------------
create table if not exists stops (
  id           uuid primary key default gen_random_uuid(),
  route_id     uuid references routes(id) on delete cascade,
  name         text not null,
  lat          double precision not null,
  lng          double precision not null,
  stop_order   integer not null,
  landmark     text,
  created_at   timestamptz default now()
);

create index if not exists stops_route_id_idx on stops(route_id);
create index if not exists stops_order_idx on stops(route_id, stop_order);

-- ---------------------------------------------------------------
-- Table: fares
-- ---------------------------------------------------------------
create table if not exists fares (
  id              uuid primary key default gen_random_uuid(),
  route_id        uuid references routes(id) on delete cascade,
  from_stop_order integer not null,
  to_stop_order   integer not null,
  price_php       numeric(10,2) not null,
  created_at      timestamptz default now(),
  -- fares are one-directional (from lower → higher order)
  constraint fares_order_check check (to_stop_order > from_stop_order)
);

create index if not exists fares_route_id_idx on fares(route_id);

-- ---------------------------------------------------------------
-- Row Level Security — read-only public access
-- ---------------------------------------------------------------
alter table routes enable row level security;
alter table stops enable row level security;
alter table fares enable row level security;

-- Allow anyone to SELECT (public data)
create policy "routes_select_public" on routes
  for select using (true);

create policy "stops_select_public" on stops
  for select using (true);

create policy "fares_select_public" on fares
  for select using (true);

-- No INSERT / UPDATE / DELETE for anon users (they are blocked by default with RLS)
