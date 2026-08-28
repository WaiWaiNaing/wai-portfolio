-- Run this once against your Neon database (Neon dashboard -> SQL Editor, or psql)
-- to create the table the testimonial submission form writes to.

CREATE TABLE IF NOT EXISTS testimonial_submissions (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  quote TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Review submissions with:
--   SELECT id, name, role, quote, created_at FROM testimonial_submissions WHERE status = 'pending' ORDER BY created_at DESC;
-- Approve one with:
--   UPDATE testimonial_submissions SET status = 'approved' WHERE id = <id>;
-- Then copy the approved quote/author into src/data/portfolio.ts's `testimonials` array by hand.
