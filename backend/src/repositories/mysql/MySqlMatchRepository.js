import { getDbPool } from '../../config/database.js';
import { MATCH_STATUS } from '../../models/constants.js';

export class MySqlMatchRepository {
  mapRow(r) {
    if (!r) return null;
    return {
      id: r.id,
      lostReportId: r.lost_report_id,
      foundReportId: r.found_report_id,
      imageScore: r.image_score,
      locationScore: r.location_score,
      timeScore: r.time_score,
      categoryScore: r.category_score,
      descriptionScore: r.description_score,
      overallScore: r.overall_score,
      matchStrength: r.match_strength,
      status: r.status,
      distanceMeters: r.distance_meters,
      locationSummary: r.location_summary,
      timeDifferenceText: r.time_difference_text,
      createdAt: r.created_at,
      updatedAt: r.updated_at,
      selectedAt: r.selected_at,
      scores: {
        image: r.image_score,
        location: r.location_score,
        time: r.time_score,
        category: r.category_score,
        description: r.description_score,
      },
    };
  }

  async findAll() {
    const db = getDbPool();
    const [rows] = await db.query('SELECT * FROM matches ORDER BY overall_score DESC;');
    return rows.map(this.mapRow);
  }

  async findById(id) {
    if (!id) return null;
    const db = getDbPool();
    const [rows] = await db.query('SELECT * FROM matches WHERE id = ? LIMIT 1;', [id]);
    return rows && rows.length > 0 ? this.mapRow(rows[0]) : null;
  }

  async findOne(predicate) {
    const all = await this.findAll();
    return all.find(predicate) || null;
  }

  async filter(predicate) {
    const all = await this.findAll();
    return all.filter(predicate);
  }

  async findByLostReportId(lostReportId) {
    const db = getDbPool();
    const [rows] = await db.query('SELECT * FROM matches WHERE lost_report_id = ? ORDER BY overall_score DESC;', [lostReportId]);
    return rows.map(this.mapRow);
  }

  async findByFoundReportId(foundReportId) {
    const db = getDbPool();
    const [rows] = await db.query('SELECT * FROM matches WHERE found_report_id = ? ORDER BY overall_score DESC;', [foundReportId]);
    return rows.map(this.mapRow);
  }

  async findForUser(userId, lostReportRepo, foundReportRepo) {
    const userLost = await lostReportRepo.findByUserId(userId);
    const userFound = await foundReportRepo.findByFinderId(userId);

    const lostIds = userLost.map((l) => l.id);
    const foundIds = userFound.map((f) => f.id);

    if (lostIds.length === 0 && foundIds.length === 0) {
      return [];
    }

    const db = getDbPool();
    const conditions = [];
    const params = [];

    if (lostIds.length > 0) {
      conditions.push(`lost_report_id IN (${lostIds.map(() => '?').join(',')})`);
      params.push(...lostIds);
    }
    if (foundIds.length > 0) {
      conditions.push(`found_report_id IN (${foundIds.map(() => '?').join(',')})`);
      params.push(...foundIds);
    }

    const [rows] = await db.query(
      `SELECT * FROM matches WHERE (${conditions.join(' OR ')}) AND status != 'REJECTED' AND overall_score >= 50 ORDER BY overall_score DESC;`,
      params
    );
    return rows.map(this.mapRow);
  }

  async create(match) {
    const db = getDbPool();
    await db.query(
      `INSERT INTO matches (
        id, lost_report_id, found_report_id, image_score, location_score, time_score,
        category_score, description_score, overall_score, match_strength, status,
        distance_meters, location_summary, time_difference_text, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW());`,
      [
        match.id,
        match.lostReportId,
        match.foundReportId,
        match.scores?.image || match.imageScore || 0,
        match.scores?.location || match.locationScore || 0,
        match.scores?.time || match.timeScore || 0,
        match.scores?.category || match.categoryScore || 0,
        match.scores?.description || match.descriptionScore || 0,
        match.overallScore,
        match.matchStrength || 'POSSIBLE_MATCH',
        match.status || MATCH_STATUS.PENDING,
        match.distanceMeters || 0,
        match.locationSummary || '',
        match.timeDifferenceText || '',
      ]
    );
    return this.findById(match.id);
  }

  async update(id, updates) {
    const db = getDbPool();
    const setClauses = [];
    const values = [];

    if (updates.status !== undefined) {
      setClauses.push('status = ?');
      values.push(updates.status);
    }
    if (updates.overallScore !== undefined) {
      setClauses.push('overall_score = ?');
      values.push(updates.overallScore);
    }
    if (updates.selectedAt !== undefined) {
      setClauses.push('selected_at = NOW()');
    }

    if (setClauses.length > 0) {
      values.push(id);
      await db.query(`UPDATE matches SET ${setClauses.join(', ')}, updated_at = NOW() WHERE id = ?;`, values);
    }

    return this.findById(id);
  }
}
