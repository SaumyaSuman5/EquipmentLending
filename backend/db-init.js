const db = require('./db');

const init = `
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  role TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS equipment (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT,
  "condition" TEXT,
  quantity INTEGER NOT NULL,
  available INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS requests (
  id TEXT PRIMARY KEY,
  user_id TEXT,
  equipment_id TEXT,
  quantity INTEGER,
  start_date TEXT,
  end_date TEXT,
  status TEXT,
  approver_id TEXT,
  created_at TEXT,
  returned_at TEXT,
  FOREIGN KEY(user_id) REFERENCES users(id),
  FOREIGN KEY(equipment_id) REFERENCES equipment(id)
);

DELETE FROM users;
DELETE FROM equipment;
DELETE FROM requests;

INSERT INTO users (id,name,email,password,role) VALUES
('u-student-1','Alice Student','alice@student.edu','password','student'),
('u-staff-1','Bob Staff','bob@staff.edu','password','staff'),
('u-admin-1','Carol Admin','carol@admin.edu','password','admin');

INSERT INTO equipment (id,name,category,"condition",quantity,available) VALUES
('e-1','Digital Camera','Electronics','Good',5,5),
('e-2','Microscope','Lab','Good',3,3),
('e-3','Football Kit','Sports','Fair',2,2);
`;

db.serialize(() => {
  db.exec(init, (err) => {
    if (err) {
      console.error('DB Init failed', err);
      process.exit(1);
    } else {
      console.log('DB initialized and seeded.');
      process.exit(0);
    }
  });
});
