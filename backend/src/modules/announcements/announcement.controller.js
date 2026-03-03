import { query } from '../../config/db.js';

export async function getAnnouncements(_req, res, next) {
  try {
    const result = await query(
      `SELECT a.id, a.title, a.content, a.category, a.created_at, u.name as author
       FROM announcements a JOIN users u ON u.id = a.author_id
       ORDER BY a.created_at DESC`
    );
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
}

export async function createAnnouncement(req, res, next) {
  try {
    const { title, content, category } = req.body;
    const result = await query(
      `INSERT INTO announcements (author_id, title, content, category)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [req.user.sub, title, content, category]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
}
