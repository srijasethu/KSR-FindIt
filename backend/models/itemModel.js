const { db } = require('../config/db');

const ItemModel = {
  async findAll() {
    const [rows] = await db.query('SELECT * FROM items ORDER BY created_at DESC');
    return rows;
  },

  async findById(id) {
    const [rows] = await db.query('SELECT * FROM items WHERE id = ?', [id]);
    return rows[0];
  },

  async create(itemData) {
    const { title, description, category, location, status, type, user_id, image_url } = itemData;
    const [result] = await db.query(
      'INSERT INTO items (title, description, category, location, status, type, user_id, image_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [title, description, category, location, status || 'pending', type, user_id, image_url]
    );
    return result.insertId;
  },
};

module.exports = ItemModel;
