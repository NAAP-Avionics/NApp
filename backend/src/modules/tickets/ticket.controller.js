import { query } from '../../config/db.js';

export async function createTicket(req, res, next) {
  try {
    const { category, description, photoUrl } = req.body;
    const created = await query(
      `INSERT INTO tickets (user_id, category_id, description, photo_url, status)
       VALUES ($1, (SELECT id FROM ticket_categories WHERE name = $2), $3, $4, 'Submitted')
       RETURNING id, description, status, created_at`,
      [req.user.sub, category, description, photoUrl || null]
    );
    res.status(201).json(created.rows[0]);
  } catch (error) {
    next(error);
  }
}

export async function getMyTickets(req, res, next) {
  try {
    const tickets = await query(
      `SELECT t.id, tc.name as category, t.description, t.status, t.created_at, t.updated_at
       FROM tickets t JOIN ticket_categories tc ON t.category_id = tc.id
       WHERE t.user_id = $1 ORDER BY t.created_at DESC`,
      [req.user.sub]
    );
    res.json(tickets.rows);
  } catch (error) {
    next(error);
  }
}

export async function listTickets(_req, res, next) {
  try {
    const tickets = await query(
      `SELECT t.id, u.name as submitted_by, tc.name as category, t.description, t.status, t.department_id
       FROM tickets t
       JOIN users u ON u.id = t.user_id
       JOIN ticket_categories tc ON tc.id = t.category_id
       ORDER BY t.created_at DESC`
    );
    res.json(tickets.rows);
  } catch (error) {
    next(error);
  }
}

export async function updateTicketStatus(req, res, next) {
  try {
    const { status, departmentId } = req.body;
    const updated = await query(
      `UPDATE tickets SET status = $1, department_id = COALESCE($2, department_id), updated_at = NOW() WHERE id = $3 RETURNING *`,
      [status, departmentId || null, req.params.id]
    );
    res.json(updated.rows[0]);
  } catch (error) {
    next(error);
  }
}
