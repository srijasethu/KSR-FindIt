import { getDbPool } from '../../config/database.js';
import { REPORT_STATUS } from '../../models/constants.js';

export class MySqlFoundReportRepository {
  mapRow(r) {
    if (!r) return null;
    return {
      id: r.id,
      finderId: r.finder_id,
      finderName: r.finder_name,
      finderEmail: r.finder_email,
      itemName: r.item_name,
      category: r.category,
      privateImage: r.private_image_url,
      privateDescription: r.private_description,
      secretIdentifyingMarks: r.secret_identifying_marks,
      locationLabel: r.location_label,
      landmarkId: r.landmark_id,
      latitude: Number(r.latitude),
      longitude: Number(r.longitude),
      foundDate: r.found_date ? new Date(r.found_date).toISOString().split('T')[0] : '',
      foundTime: r.found_time,
      status: r.status,
      isPublic: Boolean(r.is_public),
      linkedLostReportId: r.linked_lost_report_id,
      createdAt: r.created_at,
      updatedAt: r.updated_at,
      resolved_at: r.resolved_at,
      deleted_at: r.deleted_at,
    };
  }

  async findAll() {
    const db = getDbPool();
    const [rows] = await db.query('SELECT * FROM found_reports ORDER BY created_at DESC;');
    return rows.map(this.mapRow);
  }

  async findById(id) {
    if (!id) return null;
    const db = getDbPool();
    const [rows] = await db.query('SELECT * FROM found_reports WHERE id = ? LIMIT 1;', [id]);
    return rows && rows.length > 0 ? this.mapRow(rows[0]) : null;
  }

  async findActive() {
    const db = getDbPool();
    const [rows] = await db.query(`SELECT * FROM found_reports WHERE status NOT IN ('DELETED', 'RESOLVED') ORDER BY created_at DESC;`);
    return rows.map(this.mapRow);
  }

  async findByFinderId(finderId) {
    const db = getDbPool();
    const [rows] = await db.query(`SELECT * FROM found_reports WHERE finder_id = ? AND status != 'DELETED' ORDER BY created_at DESC;`, [finderId]);
    return rows.map(this.mapRow);
  }

  async filter(predicate) {
    const all = await this.findAll();
    return all.filter(predicate);
  }

  async create(item) {
    const db = getDbPool();
    await db.query(
      `INSERT INTO found_reports (
        id, finder_id, finder_name, finder_email, item_name, category, private_image_url,
        private_description, secret_identifying_marks, location_label, landmark_id,
        latitude, longitude, found_date, found_time, status, is_public, linked_lost_report_id, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW());`,
      [
        item.id,
        item.finderId,
        item.finderName,
        item.finderEmail || '',
        item.itemName,
        item.category,
        item.privateImage || item.imageUrl || '',
        item.privateDescription || item.description || '',
        item.secretIdentifyingMarks || item.uniqueDetails || '',
        item.locationLabel,
        item.landmarkId || 'canteen',
        item.latitude || 11.3562,
        item.longitude || 77.8284,
        item.foundDate || new Date().toISOString().split('T')[0],
        item.foundTime || '11:00 AM',
        item.status || REPORT_STATUS.ACTIVE,
        false, // strictly private
        item.linkedLostReportId || null,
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
    if (updates.privateImage !== undefined) {
      setClauses.push('private_image_url = ?');
      values.push(updates.privateImage);
    }
    if (updates.privateDescription !== undefined) {
      setClauses.push('private_description = ?');
      values.push(updates.privateDescription);
    }
    if (updates.secretIdentifyingMarks !== undefined) {
      setClauses.push('secret_identifying_marks = ?');
      values.push(updates.secretIdentifyingMarks);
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
    if (updates.foundDate !== undefined) {
      setClauses.push('found_date = ?');
      values.push(updates.foundDate);
    }
    if (updates.foundTime !== undefined) {
      setClauses.push('found_time = ?');
      values.push(updates.foundTime);
    }
    if (updates.status !== undefined) {
      setClauses.push('status = ?');
      values.push(updates.status);
    }
    if (updates.linkedLostReportId !== undefined) {
      setClauses.push('linked_lost_report_id = ?');
      values.push(updates.linkedLostReportId);
    }
    if (updates.resolved_at !== undefined) {
      setClauses.push('resolved_at = NOW()');
    }
    if (updates.deleted_at !== undefined) {
      setClauses.push('deleted_at = NOW()');
    }

    if (setClauses.length > 0) {
      values.push(id);
      await db.query(`UPDATE found_reports SET ${setClauses.join(', ')}, updated_at = NOW() WHERE id = ?;`, values);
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
      const [rows] = await db.query('SELECT COUNT(*) AS total FROM found_reports;');
      return rows[0]?.total || 0;
    }
    const all = await this.findAll();
    return all.filter(predicate).length;
  }
}
