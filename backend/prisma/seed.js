import { query } from '../src/config/db.js';
import bcrypt from 'bcryptjs';

async function seed() {
  const pass = await bcrypt.hash('Password123!', 10);

  await query(`INSERT INTO roles (name) VALUES ('student'), ('instructor'), ('admin') ON CONFLICT DO NOTHING`);
  await query(`INSERT INTO departments (name) VALUES ('IT Services'), ('Campus Facilities'), ('Academic Affairs'), ('Safety Office') ON CONFLICT DO NOTHING`);
  await query(`INSERT INTO ticket_categories (name) VALUES ('Facilities'), ('IT'), ('Academic'), ('Safety'), ('Others') ON CONFLICT DO NOTHING`);

  await query(
    `INSERT INTO users (student_id, name, email, password_hash, role_id, department_id)
     VALUES
      ('STU-001', 'Juan Dela Cruz', 'student@napp.edu.ph', $1, (SELECT id FROM roles WHERE name='student'), (SELECT id FROM departments WHERE name='Academic Affairs')),
      ('INS-001', 'Capt. Maria Santos', 'instructor@napp.edu.ph', $1, (SELECT id FROM roles WHERE name='instructor'), (SELECT id FROM departments WHERE name='Academic Affairs')),
      ('ADM-001', 'Admin Reyes', 'admin@napp.edu.ph', $1, (SELECT id FROM roles WHERE name='admin'), (SELECT id FROM departments WHERE name='IT Services'))
     ON CONFLICT (email) DO NOTHING`,
    [pass]
  );

  await query(
    `INSERT INTO announcements (author_id, title, content, category)
     VALUES ((SELECT id FROM users WHERE email='admin@napp.edu.ph'), 'Emergency Drill', 'Campus-wide emergency drill on Friday at 3PM.', 'Emergency')`
  );

  await query(
    `INSERT INTO tickets (user_id, category_id, department_id, description, status)
     VALUES ((SELECT id FROM users WHERE email='student@napp.edu.ph'), (SELECT id FROM ticket_categories WHERE name='Facilities'), (SELECT id FROM departments WHERE name='Campus Facilities'), 'Broken chair in Classroom B-12', 'In Review')`
  );

  console.log('Seed complete');
  process.exit(0);
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
