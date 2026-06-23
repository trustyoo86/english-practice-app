-- Users table
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Scripts table
CREATE TABLE IF NOT EXISTS scripts (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  eleven_labs_voice_id VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed data
INSERT INTO scripts (title, content, eleven_labs_voice_id) VALUES
  ('Hello World', 'Hello, my name is John. What is your name?', 'test-voice-1'),
  ('Weather', 'Today is a beautiful sunny day.', 'test-voice-2')
ON CONFLICT DO NOTHING;
