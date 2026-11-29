-- Persist every discovered ImmoGR URL independently of page acquisition.
ALTER TABLE immogr_listings
  ADD COLUMN IF NOT EXISTS listing_title text,
  ADD COLUMN IF NOT EXISTS discovery_snippet text,
  ADD COLUMN IF NOT EXISTS discovery_source_id text,
  ADD COLUMN IF NOT EXISTS published_at timestamptz,
  ADD COLUMN IF NOT EXISTS last_run_id uuid REFERENCES immogr_runs(id) ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS immogr_listings_publication_sort_idx
  ON immogr_listings (COALESCE(published_at, first_seen_at) DESC, first_seen_at DESC);
CREATE INDEX IF NOT EXISTS immogr_listings_last_run_idx
  ON immogr_listings (last_run_id);
