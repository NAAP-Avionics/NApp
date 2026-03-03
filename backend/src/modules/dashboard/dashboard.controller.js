import { query } from '../../config/db.js';

export async function getMetrics(_req, res, next) {
  try {
    const [totalTickets, byCategory, avgResolutionHours, users] = await Promise.all([
      query('SELECT COUNT(*)::int AS count FROM tickets'),
      query(`SELECT tc.name, COUNT(t.id)::int AS count FROM ticket_categories tc LEFT JOIN tickets t ON t.category_id = tc.id GROUP BY tc.name ORDER BY tc.name`),
      query(`SELECT COALESCE(AVG(EXTRACT(EPOCH FROM (updated_at - created_at))/3600), 0)::numeric(10,2) AS hours FROM tickets WHERE status = 'Resolved'`),
      query('SELECT r.name as role, COUNT(u.id)::int as count FROM roles r LEFT JOIN users u ON u.role_id = r.id GROUP BY r.name')
    ]);

    res.json({
      totalTickets: totalTickets.rows[0].count,
      ticketsByCategory: byCategory.rows,
      averageResolutionHours: avgResolutionHours.rows[0].hours,
      usersByRole: users.rows
    });
  } catch (error) {
    next(error);
  }
}
