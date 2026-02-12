CREATE TABLE IF NOT EXISTS items (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL
);

INSERT INTO items (title) VALUES
('dsa'),
('web'),
('python'),
('notes');
