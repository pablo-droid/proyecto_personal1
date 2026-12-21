DROP TABLE IF EXISTS models CASCADE;

CREATE TABLE models (
    id SERIAL PRIMARY KEY,
    glb_url TEXT NOT NULL,
    background_color TEXT DEFAULT '#000000',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE models ENABLE ROW LEVEL SECURITY;
GRANT ALL ON TABLE models TO service_role;
GRANT USAGE, SELECT ON SEQUENCE models_id_seq TO service_role;