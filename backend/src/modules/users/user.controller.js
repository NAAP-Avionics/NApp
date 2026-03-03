import { query } from '../../config/db.js';

export async function listUsers(_req, res, next) {
  try {
    const users = await query(
      `SELECT u.id, u.student_id, u.name, u.email, r.name as role, d.name as department
       FROM users u
       JOIN roles r ON r.id = u.role_id
       LEFT JOIN departments d ON d.id = u.department_id
       ORDER BY u.created_at DESC`
    );
    res.json(users.rows);
  } catch (error) {
    next(error);
  }
}

export async function assignDepartment(req, res, next) {
  try {
    const { departmentId } = req.body;
    const user = await query('UPDATE users SET department_id = $1 WHERE id = $2 RETURNING id, department_id', [departmentId, req.params.id]);
    res.json(user.rows[0]);
  } catch (error) {
    next(error);
  }
}
