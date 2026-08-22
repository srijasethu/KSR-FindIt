import { getDbPool } from '../../config/database.js';

export class MySqlNotificationRepository {
  mapRow(r) {
    if (!r) return null;
    return {
      id: r.id,
      userId: r.user_id,
      title: r.title,
      message: r.message,
      link: r.link,
      type: r.type,
      relatedReportId: r.related_report_id,
      relatedMatchId: r.related_match_id,
      read: Boolean(r.read_status),
      createdAt: r.created_at,
      readAt: r.read_at,
    };
  }

  async findAll() {
    const db = getDbPool();
    const [rows] = await db.query('SELECT * FROM notifications ORDER BY created_at DESC;');
    return rows.map(this.mapRow);
  }

  async findById(id) {
    if (!id) return null;
    const db = getDbPool();
    const [rows] = await db.query('SELECT * FROM notifications WHERE id = ? LIMIT 1;', [id]);
    return rows && rows.length > 0 ? this.mapRow(rows[0]) : null;
  }

  async findByUserId(userId) {
    const db = getDbPool();
    const [rows] = await db.query('SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC;', [userId]);
    return rows.map(this.mapRow);
  }

  async create(notif) {
    const db = getDbPool();
    await db.query(
      `INSERT INTO notifications (
        id, user_id, title, message, link, type, related_report_id, related_match_id, read_status, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NOW());`,
      [
        notif.id,
        notif.userId,
        notif.title,
        notif.message,
        notif.link || '/notifications',
        notif.type || 'GENERAL',
        notif.relatedReportId || null,
        notif.relatedMatchId || null,
        notif.read || false,
      ]
    );
    return this.findById(notif.id);
  }

  async markAsRead(id, userId) {
    const db = getDbPool();
    await db.query('UPDATE notifications SET read_status = 1, read_at = NOW() WHERE id = ? AND user_id = ?;', [id, userId]);
    return this.findById(id);
  }

  async markAllAsRead(userId) {
    const db = getDbPool();
    const [result] = await db.query('UPDATE notifications SET read_status = 1, read_at = NOW() WHERE user_id = ? AND read_status = 0;', [userId]);
    return result.affectedRows;
  }
}
