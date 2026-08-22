import { getDbPool } from '../../config/database.js';

export class MySqlUserRepository {
  async findAll() {
    const db = getDbPool();
    const [rows] = await db.query('SELECT * FROM users ORDER BY created_at DESC;');
    return rows.map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      password: u.password_hash,
      studentId: u.student_id,
      department: u.department,
      role: u.role,
      roleTitle: u.role_title,
      avatar: u.avatar_url,
      trustScore: u.trust_score,
      itemsReturned: u.items_returned,
      emailVerified: Boolean(u.email_verified),
      accountStatus: u.account_status,
      createdAt: u.created_at,
      updatedAt: u.updated_at,
      lastLoginAt: u.last_login_at,
    }));
  }

  async findById(id) {
    if (!id) return null;
    const db = getDbPool();
    const [rows] = await db.query('SELECT * FROM users WHERE id = ? LIMIT 1;', [id]);
    if (!rows || rows.length === 0) return null;
    const u = rows[0];
    return {
      id: u.id,
      name: u.name,
      email: u.email,
      password: u.password_hash,
      studentId: u.student_id,
      department: u.department,
      role: u.role,
      roleTitle: u.role_title,
      avatar: u.avatar_url,
      trustScore: u.trust_score,
      itemsReturned: u.items_returned,
      emailVerified: Boolean(u.email_verified),
      accountStatus: u.account_status,
      createdAt: u.created_at,
      updatedAt: u.updated_at,
      lastLoginAt: u.last_login_at,
    };
  }

  async findByIdSafe(id) {
    const user = await this.findById(id);
    if (!user) return null;
    const { password, ...safeUser } = user;
    return safeUser;
  }

  async findByEmail(email) {
    if (!email) return null;
    const db = getDbPool();
    const [rows] = await db.query('SELECT * FROM users WHERE LOWER(email) = LOWER(?) LIMIT 1;', [email.trim()]);
    if (!rows || rows.length === 0) return null;
    const u = rows[0];
    return {
      id: u.id,
      name: u.name,
      email: u.email,
      password: u.password_hash,
      studentId: u.student_id,
      department: u.department,
      role: u.role,
      roleTitle: u.role_title,
      avatar: u.avatar_url,
      trustScore: u.trust_score,
      itemsReturned: u.items_returned,
      emailVerified: Boolean(u.email_verified),
      accountStatus: u.account_status,
      createdAt: u.created_at,
      updatedAt: u.updated_at,
      lastLoginAt: u.last_login_at,
    };
  }

  async create(user) {
    const db = getDbPool();
    await db.query(
      `INSERT INTO users (
        id, name, email, password_hash, student_id, department, role, role_title,
        avatar_url, trust_score, items_returned, email_verified, account_status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW());`,
      [
        user.id,
        user.name,
        user.email.toLowerCase().trim(),
        user.password || user.passwordHash || 'hash',
        user.studentId || user.collegeId || user.collegeIdNumber || null,
        user.department || 'General Engineering',
        user.role || 'USER',
        user.roleTitle || 'Student Member',
        user.avatar || null,
        user.trustScore || '⭐ Verified Student',
        user.itemsReturned || 0,
        user.emailVerified !== false,
        user.accountStatus || 'ACTIVE',
      ]
    );
    return user;
  }

  async update(id, updates) {
    const db = getDbPool();
    const setClauses = [];
    const values = [];

    if (updates.name !== undefined) {
      setClauses.push('name = ?');
      values.push(updates.name);
    }
    if (updates.password !== undefined) {
      setClauses.push('password_hash = ?');
      values.push(updates.password);
    }
    if (updates.studentId !== undefined || updates.collegeId !== undefined) {
      setClauses.push('student_id = ?');
      values.push(updates.studentId || updates.collegeId);
    }
    if (updates.department !== undefined) {
      setClauses.push('department = ?');
      values.push(updates.department);
    }
    if (updates.avatar !== undefined) {
      setClauses.push('avatar_url = ?');
      values.push(updates.avatar);
    }
    if (updates.lastLoginAt !== undefined) {
      setClauses.push('last_login_at = NOW()');
    }

    if (setClauses.length > 0) {
      values.push(id);
      await db.query(`UPDATE users SET ${setClauses.join(', ')}, updated_at = NOW() WHERE id = ?;`, values);
    }

    return this.findById(id);
  }

  async count() {
    const db = getDbPool();
    const [rows] = await db.query('SELECT COUNT(*) AS total FROM users;');
    return rows[0]?.total || 0;
  }
}
