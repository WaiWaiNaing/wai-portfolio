-- Run this once against your Neon database (Neon dashboard -> SQL Editor, or psql)
-- to create the table the testimonial submission form writes to.

CREATE TABLE IF NOT EXISTS testimonial_submissions (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  quote TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Safe to re-run against a table created before sort_order existed.
ALTER TABLE testimonial_submissions ADD COLUMN IF NOT EXISTS sort_order INTEGER NOT NULL DEFAULT 0;

-- Review submissions with:
--   SELECT id, name, role, quote, sort_order, created_at FROM testimonial_submissions WHERE status = 'pending' ORDER BY sort_order ASC, created_at DESC;
-- Approve one with:
--   UPDATE testimonial_submissions SET status = 'approved' WHERE id = <id>;
-- Change its display position with:
--   UPDATE testimonial_submissions SET sort_order = <n> WHERE id = <id>;  -- lower numbers come first
-- Then copy the approved quote/author into src/data/portfolio.ts's `testimonials` array by hand.
