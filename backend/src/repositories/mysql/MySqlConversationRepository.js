import { getDbPool } from '../../config/database.js';

export class MySqlConversationRepository {
  mapRow(c, messages = []) {
    if (!c) return null;
    return {
      id: c.id,
      matchId: c.match_id,
      lostReportId: c.lost_report_id,
      foundReportId: c.found_report_id,
      lostItemName: c.lost_item_name,
      finderId: c.finder_id,
      finderName: c.finder_name,
      claimantId: c.claimant_id,
      claimantName: c.claimant_name,
      status: c.status,
      verificationRating: c.verification_rating,
      verificationNotes: c.verification_notes,
      handoverDetails: {
        locationId: c.handover_location_id || 'sec_office',
        locationName: c.handover_location_name || 'College Security Office (Main Gate)',
        finderConfirmed: Boolean(c.handover_finder_confirmed),
        ownerConfirmed: Boolean(c.handover_owner_confirmed),
        scheduledTime: c.handover_scheduled_time || 'Pending arrangement',
      },
      messages: messages.map((m) => ({
        id: m.id,
        senderId: m.sender_id,
        senderName: m.sender_name,
        text: m.text,
        timestamp: m.created_at ? new Date(m.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '',
        isVerificationPrompt: Boolean(m.is_verification_prompt),
        createdAt: m.created_at,
      })),
      createdAt: c.created_at,
      lastMessageAt: c.last_message_at,
    };
  }

  async findAll() {
    const db = getDbPool();
    const [convRows] = await db.query('SELECT * FROM conversations ORDER BY last_message_at DESC;');
    const results = [];

    for (const c of convRows) {
      const [msgRows] = await db.query('SELECT * FROM messages WHERE conversation_id = ? ORDER BY created_at ASC;', [c.id]);
      results.push(this.mapRow(c, msgRows));
    }
    return results;
  }

  async findById(id) {
    if (!id) return null;
    const db = getDbPool();
    const [convRows] = await db.query('SELECT * FROM conversations WHERE id = ? LIMIT 1;', [id]);
    if (!convRows || convRows.length === 0) return null;

    const [msgRows] = await db.query('SELECT * FROM messages WHERE conversation_id = ? ORDER BY created_at ASC;', [id]);
    return this.mapRow(convRows[0], msgRows);
  }

  async findOne(predicate) {
    const all = await this.findAll();
    return all.find(predicate) || null;
  }

  async findForUser(userId) {
    const db = getDbPool();
    const [convRows] = await db.query(
      'SELECT * FROM conversations WHERE finder_id = ? OR claimant_id = ? ORDER BY last_message_at DESC;',
      [userId, userId]
    );

    const results = [];
    for (const c of convRows) {
      const [msgRows] = await db.query('SELECT * FROM messages WHERE conversation_id = ? ORDER BY created_at ASC;', [c.id]);
      results.push(this.mapRow(c, msgRows));
    }
    return results;
  }

  async create(conv) {
    const db = getDbPool();
    await db.query(
      `INSERT INTO conversations (
        id, match_id, lost_report_id, found_report_id, lost_item_name,
        finder_id, finder_name, claimant_id, claimant_name, status,
        verification_rating, verification_notes, handover_location_id,
        handover_location_name, handover_finder_confirmed, handover_owner_confirmed,
        handover_scheduled_time, created_at, updated_at, last_message_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW(), NOW());`,
      [
        conv.id,
        conv.matchId || null,
        conv.lostReportId,
        conv.foundReportId,
        conv.lostItemName,
        conv.finderId,
        conv.finderName,
        conv.claimantId,
        conv.claimantName,
        conv.status || 'IN_PROGRESS',
        conv.verificationRating || 'PENDING',
        conv.verificationNotes || null,
        conv.handoverDetails?.locationId || 'sec_office',
        conv.handoverDetails?.locationName || 'College Security Office (Main Gate)',
        conv.handoverDetails?.finderConfirmed || false,
        conv.handoverDetails?.ownerConfirmed || false,
        conv.handoverDetails?.scheduledTime || 'Pending arrangement',
      ]
    );

    if (Array.isArray(conv.messages) && conv.messages.length > 0) {
      for (const msg of conv.messages) {
        await db.query(
          `INSERT INTO messages (id, conversation_id, sender_id, sender_name, text, is_verification_prompt, created_at)
           VALUES (?, ?, ?, ?, ?, ?, NOW());`,
          [msg.id, conv.id, msg.senderId, msg.senderName, msg.text, msg.isVerificationPrompt || false]
        );
      }
    }

    return this.findById(conv.id);
  }

  async addMessage(conversationId, message) {
    const db = getDbPool();
    await db.query(
      `INSERT INTO messages (id, conversation_id, sender_id, sender_name, text, is_verification_prompt, created_at)
       VALUES (?, ?, ?, ?, ?, ?, NOW());`,
      [message.id, conversationId, message.senderId, message.senderName, message.text, message.isVerificationPrompt || false]
    );

    await db.query(`UPDATE conversations SET last_message_at = NOW(), updated_at = NOW() WHERE id = ?;`, [conversationId]);
    return this.findById(conversationId);
  }

  async update(id, updates) {
    const db = getDbPool();
    const setClauses = [];
    const values = [];

    if (updates.status !== undefined) {
      setClauses.push('status = ?');
      values.push(updates.status);
    }
    if (updates.verificationRating !== undefined) {
      setClauses.push('verification_rating = ?');
      values.push(updates.verificationRating);
    }
    if (updates.verificationNotes !== undefined) {
      setClauses.push('verification_notes = ?');
      values.push(updates.verificationNotes);
    }
    if (updates.handoverDetails !== undefined) {
      if (updates.handoverDetails.locationId !== undefined) {
        setClauses.push('handover_location_id = ?');
        values.push(updates.handoverDetails.locationId);
      }
      if (updates.handoverDetails.locationName !== undefined) {
        setClauses.push('handover_location_name = ?');
        values.push(updates.handoverDetails.locationName);
      }
      if (updates.handoverDetails.finderConfirmed !== undefined) {
        setClauses.push('handover_finder_confirmed = ?');
        values.push(updates.handoverDetails.finderConfirmed);
      }
      if (updates.handoverDetails.ownerConfirmed !== undefined) {
        setClauses.push('handover_owner_confirmed = ?');
        values.push(updates.handoverDetails.ownerConfirmed);
      }
      if (updates.handoverDetails.scheduledTime !== undefined) {
        setClauses.push('handover_scheduled_time = ?');
        values.push(updates.handoverDetails.scheduledTime);
      }
    }

    if (setClauses.length > 0) {
      values.push(id);
      await db.query(`UPDATE conversations SET ${setClauses.join(', ')}, updated_at = NOW() WHERE id = ?;`, values);
    }

    return this.findById(id);
  }
}
