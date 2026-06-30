-- ═══════════════════════════════════════════════════════════════════════════
-- NIVRELO DATABASE SCHEMA v1.0
-- Run in Supabase SQL Editor: Dashboard → SQL Editor → New Query
-- ═══════════════════════════════════════════════════════════════════════════

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ── ASSESSMENTS ──────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS assessments (
  id              UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  session_id      TEXT        NOT NULL,
  answers         JSONB       NOT NULL,
  score           INTEGER,
  tier            TEXT        CHECK (tier IN ('Foundation','Developing','Scaling','Leading')),
  time_saved_hrs  INTEGER,
  cost_saved_gbp  INTEGER,
  agent_recs      JSONB,
  insight_text    TEXT,
  email           TEXT
);

CREATE INDEX IF NOT EXISTS assessments_session_id_idx ON assessments(session_id);
CREATE INDEX IF NOT EXISTS assessments_created_at_idx ON assessments(created_at DESC);
CREATE INDEX IF NOT EXISTS assessments_email_idx      ON assessments(email) WHERE email IS NOT NULL;

-- ── LEADS ─────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS leads (
  id              UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  email           TEXT        NOT NULL UNIQUE,
  name            TEXT,
  company         TEXT,
  phone           TEXT,
  assessment_id   UUID        REFERENCES assessments(id) ON DELETE SET NULL,
  source          TEXT        DEFAULT 'assessment',
  status          TEXT        NOT NULL DEFAULT 'assessment_complete'
                              CHECK (status IN (
                                'assessment_complete',
                                'email_captured',
                                'audit_interested',
                                'audit_booked',
                                'audit_paid',
                                'audit_complete',
                                'proposal_sent',
                                'contract_sent',
                                'client_active',
                                'churned'
                              ))
);

CREATE INDEX IF NOT EXISTS leads_email_idx      ON leads(email);
CREATE INDEX IF NOT EXISTS leads_status_idx     ON leads(status);
CREATE INDEX IF NOT EXISTS leads_created_at_idx ON leads(created_at DESC);

-- ── AUDIT BOOKINGS ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS audit_bookings (
  id                  UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  lead_id             UUID        NOT NULL REFERENCES leads(id) ON DELETE RESTRICT,
  stripe_payment_id   TEXT        UNIQUE,
  slot_datetime       TIMESTAMPTZ,
  status              TEXT        NOT NULL DEFAULT 'pending_payment'
                                  CHECK (status IN (
                                    'pending_payment',
                                    'paid',
                                    'session_1_scheduled',
                                    'session_1_complete',
                                    'session_2_complete',
                                    'session_3_complete',
                                    'report_in_progress',
                                    'report_delivered',
                                    'cancelled',
                                    'refunded'
                                  )),
  session_notes       JSONB,
  report_url          TEXT,
  amount_gbp          INTEGER     DEFAULT 99700  -- pence: £997.00
);

CREATE INDEX IF NOT EXISTS audit_bookings_lead_id_idx ON audit_bookings(lead_id);
CREATE INDEX IF NOT EXISTS audit_bookings_status_idx  ON audit_bookings(status);

-- ── CONTRACTS ─────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS contracts (
  id                      UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  lead_id                 UUID        NOT NULL REFERENCES leads(id) ON DELETE RESTRICT,
  tier                    TEXT        NOT NULL
                                      CHECK (tier IN ('foundation','operational','enterprise')),
  stripe_subscription_id  TEXT        UNIQUE,
  status                  TEXT        NOT NULL DEFAULT 'draft'
                                      CHECK (status IN (
                                        'draft',
                                        'sent',
                                        'signed',
                                        'active',
                                        'paused',
                                        'cancelled'
                                      )),
  signed_at               TIMESTAMPTZ,
  monthly_value_gbp       INTEGER,    -- in pence: 89500 = £895.00
  billing_cycle           TEXT        NOT NULL DEFAULT 'monthly'
                                      CHECK (billing_cycle IN ('monthly','annual'))
);

CREATE INDEX IF NOT EXISTS contracts_lead_id_idx ON contracts(lead_id);
CREATE INDEX IF NOT EXISTS contracts_status_idx  ON contracts(status);

-- ── AGENT USAGE LOGS (NOVA-UO tracking) ──────────────────────────────────────
CREATE TABLE IF NOT EXISTS agent_logs (
  id              UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  agent_code      TEXT        NOT NULL,
  task_type       TEXT,
  input_tokens    INTEGER,
  output_tokens   INTEGER,
  cost_gbp        DECIMAL(10,6),
  session_id      TEXT,
  model           TEXT        DEFAULT 'claude-sonnet-4-6'
);

CREATE INDEX IF NOT EXISTS agent_logs_agent_code_idx  ON agent_logs(agent_code);
CREATE INDEX IF NOT EXISTS agent_logs_created_at_idx  ON agent_logs(created_at DESC);
CREATE INDEX IF NOT EXISTS agent_logs_session_id_idx  ON agent_logs(session_id) WHERE session_id IS NOT NULL;

-- ── ROW LEVEL SECURITY ────────────────────────────────────────────────────────
ALTER TABLE assessments     ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads           ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_bookings  ENABLE ROW LEVEL SECURITY;
ALTER TABLE contracts       ENABLE ROW LEVEL SECURITY;
ALTER TABLE agent_logs      ENABLE ROW LEVEL SECURITY;

-- Public (anon) can insert assessments — anonymous survey, no auth required
CREATE POLICY "anon_insert_assessments"
  ON assessments FOR INSERT TO anon
  WITH CHECK (true);

-- All other access goes through service role (server-side Next.js API routes only)
-- No public SELECT policies — data never exposed directly to browser

-- ── HELPFUL VIEWS ─────────────────────────────────────────────────────────────

-- NOVA-BI: monthly assessment summary
CREATE OR REPLACE VIEW monthly_assessment_summary AS
SELECT
  DATE_TRUNC('month', created_at) AS month,
  COUNT(*)                         AS total_assessments,
  COUNT(email)                     AS emails_captured,
  ROUND(AVG(score), 1)             AS avg_score,
  COUNT(CASE WHEN tier = 'Foundation' THEN 1 END) AS tier_foundation,
  COUNT(CASE WHEN tier = 'Developing' THEN 1 END) AS tier_developing,
  COUNT(CASE WHEN tier = 'Scaling'    THEN 1 END) AS tier_scaling,
  COUNT(CASE WHEN tier = 'Leading'    THEN 1 END) AS tier_leading
FROM assessments
GROUP BY 1
ORDER BY 1 DESC;

-- NOVA-F: MRR tracker
CREATE OR REPLACE VIEW mrr_summary AS
SELECT
  COUNT(*)                                              AS active_contracts,
  SUM(monthly_value_gbp) / 100.0                        AS mrr_gbp,
  COUNT(CASE WHEN tier = 'foundation'  THEN 1 END)      AS foundation_count,
  COUNT(CASE WHEN tier = 'operational' THEN 1 END)      AS operational_count,
  COUNT(CASE WHEN tier = 'enterprise'  THEN 1 END)      AS enterprise_count
FROM contracts
WHERE status = 'active';

-- NOVA-UO: agent usage cost by month
CREATE OR REPLACE VIEW monthly_agent_cost AS
SELECT
  DATE_TRUNC('month', created_at) AS month,
  agent_code,
  COUNT(*)                         AS calls,
  SUM(input_tokens)                AS total_input_tokens,
  SUM(output_tokens)               AS total_output_tokens,
  ROUND(SUM(cost_gbp)::NUMERIC, 4) AS total_cost_gbp
FROM agent_logs
GROUP BY 1, 2
ORDER BY 1 DESC, total_cost_gbp DESC;
