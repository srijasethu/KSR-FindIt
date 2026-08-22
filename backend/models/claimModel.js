const { db } = require('../config/db');

const ClaimModel = {
  async findByItemId(itemId) {
    const [rows] = await db.query('SELECT * FROM claims WHERE item_id = ?', [itemId]);
    return rows;
  },

  async create(claimData) {
    const { item_id, claimer_id, proof_description, status } = claimData;
    const [result] = await db.query(
      'INSERT INTO claims (item_id, claimer_id, proof_description, status) VALUES (?, ?, ?, ?)',
      [item_id, claimer_id, proof_description, status || 'pending']
    );
    return result.insertId;
  },
};

module.exports = ClaimModel;
