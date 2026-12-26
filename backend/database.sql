DROP TABLE IF EXISTS users CASCADE;

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE,
    password_hash TEXT,
    firebase_uid TEXT UNIQUE,
    role TEXT NOT NULL DEFAULT 'user',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE users ENABLE ROW LEVEL SECURITY;
GRANT ALL ON TABLE users TO service_role;
GRANT USAGE, SELECT ON SEQUENCE users_id_seq TO service_role;

DROP TABLE IF EXISTS models CASCADE;

CREATE TABLE models (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    glb_url TEXT NOT NULL,
    background_color TEXT DEFAULT '#000000',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    tags TEXT[] NOT NULL DEFAULT '{}'
);

ALTER TABLE models ENABLE ROW LEVEL SECURITY;
GRANT ALL ON TABLE models TO service_role;
GRANT USAGE, SELECT ON SEQUENCE models_id_seq TO service_role;

DROP TABLE IF EXISTS favorites CASCADE;

CREATE TABLE favorites (
    user_id INT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    model_id INT NOT NULL,
    FOREIGN KEY (model_id) REFERENCES models(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (user_id, model_id)
);

ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;
GRANT ALL ON TABLE favorites TO service_role;

DROP TABLE IF EXISTS comments CASCADE;

CREATE TABLE comments (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    model_id INT NOT NULL,
    FOREIGN KEY (model_id) REFERENCES models(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
GRANT ALL ON TABLE comments TO service_role;
GRANT USAGE, SELECT ON SEQUENCE comments_id_seq TO service_role;