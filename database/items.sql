CREATE TABLE IF NOT EXISTS items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  done INTEGER NOT NULL DEFAULT 0
);

INSERT INTO items (title, done) VALUES ("แต่งบทกวีเกี่ยวกับฤดูฝน", 0);
INSERT INTO items (title, done) VALUES ("ทำโมเดลระบบสุริยะ", 0);
INSERT INTO items (title, done) VALUES ("ฝึกคำนวณเงินทอน", 0);
