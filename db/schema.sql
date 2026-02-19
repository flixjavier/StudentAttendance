CREATE TABLE IF NOT EXIST students (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  class_name TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sessions (
  ID TEXT PRIMARY KEY,
  class_name TEXT NOT NULL,
  token TEXT NOT NULL,
  starts_at TEXT NOT NULL,
  ends_at TEXT NOT NULL,
  is_open INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IS NOT EXISTS attendance (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  session_id TEXT NOT NULL, 
  student_id TEXT NOT NULL,
  scanned_at TEXT NOT NULL, 
  status TEXT NOT NULL default 'present',
  UNIQUE(session_id, student_id),
  FOREIGN KEY(session_id) REFERENCES sessions(id), 
  FOREIGN KEY(student_id) REFERENCES students (id)
);

