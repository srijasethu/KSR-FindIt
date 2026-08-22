import { getDbPool } from '../../config/database.js';
import { REPORT_STATUS } from '../../models/constants.js';

export class MySqlLostReportRepository {
  mapRow(r) {
    if (!r) return null;
    return {
      id: r.id,
      userId: r.user_id,
      userName: r.user_name,
      userEmail: r.user_email,
      itemName: r.item_name,
      category: r.category,
      publicImage: r.public_image_url,
      publicDescription: r.public_description,
      locationLabel: r.location_label,
      landmarkId: r.landmark_id,
      latitude: Number(r.latitude),
      longitude: Number(r.longitude),
      lostDate: r.lost_date ? new Date(r.lost_date).toISOString().split('T')[0] : '',
      lostTime: r.lost_time,
      timeRange: r.time_range,
      status: r.status,
      isPublic: Boolean(r.is_public),
      resolutionType: r.resolution_type,
      resolvedReason: r.resolved_reason,
      createdAt: r.created_at,
      updatedAt: r.updated_at,
      resolved_at: r.resolved_at,
      deleted_at: r.deleted_at,
    };
  }

  async findAll() {
    const db = getDbPool();
    const [rows] = await db.query('SELECT * FROM lost_reports ORDER BY created_at DESC;');
    return rows.map(this.mapRow);
  }

  async findById(id) {
    if (!id) return null;
    const db = getDbPool();
    const [rows] = await db.query('SELECT * FROM lost_reports WHERE id = ? LIMIT 1;', [id]);
    return rows && rows.length > 0 ? this.mapRow(rows[0]) : null;
  }

  async findActive(filters = {}) {
    const { search, category, location, page = 1, limit = 50 } = filters;
    const db = getDbPool();

    let whereSql = `WHERE status NOT IN ('DELETED', 'RESOLVED')`;
    const params = [];

    if (category && category !== 'All Categories') {
      whereSql += ' AND category = ?';
      params.push(category);
    }

    if (location && location !== 'All Locations') {
      whereSql += ' AND (landmark_id = ? OR location_label LIKE ?)';
      params.push(location, `%${location}%`);
    }

    if (search && search.trim()) {
      const q = `%${search.trim()}%`;
      whereSql += ' AND (item_name LIKE ? OR public_description LIKE ? OR location_label LIKE ? OR category LIKE ?)';
      params.push(q, q, q, q);
    }

    // Count query
    const [countRows] = await db.query(`SELECT COUNT(*) AS total FROM lost_reports ${whereSql};`, params);
    const total = countRows[0]?.total || 0;

    // Paginated query
    const offset = (Number(page) - 1) * Number(limit);
    const [rows] = await db.query(
      `SELECT * FROM lost_reports ${whereSql} ORDER BY created_at DESC LIMIT ? OFFSET ?;`,
      [...params, Number(limit), Number(offset)]
    );

    return {
      reports: rows.map(this.mapRow),
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / Number(limit)) || 1,
    };
  }

  async findByUserId(userId, status = null) {
    const db = getDbPool();
    let whereSql = `WHERE user_id = ? AND status != 'DELETED'`;
    const params = [userId];

    if (status && status !== 'all') {
      whereSql += ' AND status = ?';
      params.push(status.toUpperCase());
    }

    const [rows] = await db.query(`SELECT * FROM lost_reports ${whereSql} ORDER BY created_at DESC;`, params);
    return rows.map(this.mapRow);
  }

  async filter(predicate) {
    const all = await this.findAll();
    return all.filter(predicate);
  }

  async create(item) {
    const db = getDbPool();
    await db.query(
      `INSERT INTO lost_reports (
        id, user_id, user_name, user_email, item_name, category, public_image_url,
        public_description, location_label, landmark_id, latitude, longitude,
        lost_date, lost_time, time_range, status, is_public, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW());`,
      [
        item.id,
        item.userId,
        item.userName,
        item.userEmail || '',
        item.itemName,
        item.category,
        item.publicImage || item.imageUrl || null,
        item.publicDescription || item.description || '',
        item.locationLabel,
        item.landmarkId || 'canteen',
        item.latitude || 11.3562,
        item.longitude || 77.8284,
        item.lostDate || new Date().toISOString().split('T')[0],
        item.lostTime || '10:30 AM',
        item.timeRange || '',
        item.status || REPORT_STATUS.ACTIVE,
        item.isPublic !== false,
      ]
    );
    return this.findById(item.id);
  }

  async update(id, updates) {
    const db = getDbPool();
    const setClauses = [];
    const values = [];

    if (updates.itemName !== undefined) {
      setClauses.push('item_name = ?');
      values.push(updates.itemName);
    }
    if (updates.category !== undefined) {
      setClauses.push('category = ?');
      values.push(updates.category);
    }
    if (updates.publicImage !== undefined) {
      setClauses.push('public_image_url = ?');
      values.push(updates.publicImage);
    }
    if (updates.publicDescription !== undefined || updates.description !== undefined) {
      setClauses.push('public_description = ?');
      values.push(updates.publicDescription || updates.description);
    }
    if (updates.locationLabel !== undefined) {
      setClauses.push('location_label = ?');
      values.push(updates.locationLabel);
    }
    if (updates.landmarkId !== undefined) {
      setClauses.push('landmark_id = ?');
      values.push(updates.landmarkId);
    }
    if (updates.latitude !== undefined) {
      setClauses.push('latitude = ?');
      values.push(updates.latitude);
    }
    if (updates.longitude !== undefined) {
      setClauses.push('longitude = ?');
      values.push(updates.longitude);
    }
    if (updates.lostDate !== undefined) {
      setClauses.push('lost_date = ?');
      values.push(updates.lostDate);
    }
    if (updates.lostTime !== undefined) {
      setClauses.push('lost_time = ?');
      values.push(updates.lostTime);
    }
    if (updates.timeRange !== undefined) {
      setClauses.push('time_range = ?');
      values.push(updates.timeRange);
    }
    if (updates.status !== undefined) {
      setClauses.push('status = ?');
      values.push(updates.status);
    }
    if (updates.resolutionType !== undefined) {
      setClauses.push('resolution_type = ?');
      values.push(updates.resolutionType);
    }
    if (updates.resolvedReason !== undefined) {
      setClauses.push('resolved_reason = ?');
      values.push(updates.resolvedReason);
    }
    if (updates.resolved_at !== undefined || updates.resolvedAt !== undefined) {
      setClauses.push('resolved_at = NOW()');
    }
    if (updates.deleted_at !== undefined || updates.deletedAt !== undefined) {
      setClauses.push('deleted_at = NOW()');
    }

    if (setClauses.length > 0) {
      values.push(id);
      await db.query(`UPDATE lost_reports SET ${setClauses.join(', ')}, updated_at = NOW() WHERE id = ?;`, values);
    }

    return this.findById(id);
  }

  async softDelete(id) {
    return this.update(id, {
      status: REPORT_STATUS.DELETED,
      deleted_at: new Date().toISOString(),
    });
  }

  async count(predicate = null) {
    const db = getDbPool();
    if (!predicate) {
      const [rows] = await db.query('SELECT COUNT(*) AS total FROM lost_reports;');
      return rows[0]?.total || 0;
    }
    const all = await this.findAll();
    return all.filter(predicate).length;
  }
}
