-- Nivrelo Phase 3 — /free-assessment backend tables.
-- No supabase/ directory existed before this migration; run this via the
-- Supabase SQL editor or `supabase db push` before the /api/assessment
-- route will work end-to-end. Matches src/types/index.ts DbAssessment/DbLead.

create table if not exists assessments (
  id              uuid primary key default gen_random_uuid(),
  created_at      timestamptz not null default now(),
  answers         jsonb not null,
  score           integer not null,
  band            text not null,
  tier_lean       text,
  observations    jsonb not null,
  savings_range   text not null,
  name            text not null,
  company         text not null,
  email           text not null,
  phone           text,
  consent         boolean not null default false,
  ip_hash         text not null
);

create index if not exists assessments_ip_hash_created_at_idx
  on assessments (ip_hash, created_at);

create table if not exists leads (
  id              uuid primary key default gen_random_uuid(),
  created_at      timestamptz not null default now(),
  email           text not null,
  name            text,
  company         text,
  phone           text,
  assessment_id   uuid references assessments(id),
  source          text,
  status          text not null default 'new'
);

create index if not exists leads_email_idx on leads (email);

-- RLS enabled with no policies: only the service-role key (used server-side
-- in src/lib/supabase/server.ts's createServiceClient) can read or write.
-- The anon/public key used by the browser client has no access at all.
alter table assessments enable row level security;
alter table leads enable row level security;
