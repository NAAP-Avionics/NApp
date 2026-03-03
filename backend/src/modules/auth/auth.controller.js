import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { query } from '../../config/db.js';

export async function register(req, res, next) {
  try {
    const { studentId, name, email, password, role } = req.body;
    const passwordHash = await bcrypt.hash(password, 10);

    const created = await query(
      `INSERT INTO users (student_id, name, email, password_hash, role_id)
       VALUES ($1, $2, $3, $4, (SELECT id FROM roles WHERE name = $5))
       RETURNING id, student_id, name, email`,
      [studentId, name, email, passwordHash, role]
    );

    res.status(201).json({ user: created.rows[0] });
  } catch (error) {
    next(error);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const result = await query(
      `SELECT u.id, u.name, u.email, u.password_hash, r.name as role
       FROM users u JOIN roles r ON r.id = u.role_id WHERE u.email = $1`,
      [email]
    );

    const user = result.rows[0];
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    const token = jwt.sign({ sub: user.id, role: user.role, name: user.name }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '1d'
    });

    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    next(error);
  }
}

export async function forgotPassword(req, res) {
  res.json({ message: `Password reset instructions sent to ${req.body.email} (mock).` });
}
