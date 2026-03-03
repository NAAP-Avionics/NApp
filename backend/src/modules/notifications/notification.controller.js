import { query } from '../../config/db.js';

export async function getMyNotifications(req, res, next) {
  try {
    const result = await query('SELECT * FROM notifications WHERE user_id = $1 ORDER BY created_at DESC', [req.user.sub]);
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
}

export async function broadcastEmergency(req, res, next) {
  try {
    const { title, message } = req.body;
    const users = await query('SELECT id FROM users');
    await Promise.all(
      users.rows.map((u) =>
        query('INSERT INTO notifications (user_id, title, message, type) VALUES ($1, $2, $3, $4)', [u.id, title, message, 'Emergency'])
      )
    );

    // FCM integration point (mock)
    res.status(201).json({ message: 'Emergency broadcast queued.', recipients: users.rowCount });
  } catch (error) {
    next(error);
  }
}
