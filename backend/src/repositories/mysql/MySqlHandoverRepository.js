import { getDbPool } from '../../config/database.js';

export class MySqlHandoverRepository {
  mapRow(r) {
    if (!r) return null;
    return {
      id: r.id,
      matchId: r.match_id,
      handoverLocation: r.handover_location,
      status: r.status,
      finderConfirmed: Boolean(r.finder_confirmed),
      ownerConfirmed: Boolean(r.owner_confirmed),
      createdAt: r.created_at,
      completedAt: r.completed_at,
    };
  }

  async findByMatchId(matchId) {
    const db = getDbPool();
    const [rows] = await db.query('SELECT * FROM handovers WHERE match_id = ? LIMIT 1;', [matchId]);
    return rows && rows.length > 0 ? this.mapRow(rows[0]) : null;
  }

  async create(handover) {
    const db = getDbPool();
    await db.query(
      `INSERT INTO handovers (id, match_id, handover_location, status, finder_confirmed, owner_confirmed, created_at)
       VALUES (?, ?, ?, ?, ?, ?, NOW());`,
      [
        handover.id,
        handover.matchId,
        handover.handoverLocation,
        handover.status || 'PENDING',
        handover.finderConfirmed || false,
        handover.ownerConfirmed || false,
      ]
    );
    return this.findByMatchId(handover.matchId);
  }
}
