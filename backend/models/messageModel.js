const { db } = require('../config/db');

const MessageModel = {
  async getConversation(senderId, receiverId) {
    const [rows] = await db.query(
      'SELECT * FROM messages WHERE (sender_id = ? AND receiver_id = ?) OR (sender_id = ? AND receiver_id = ?) ORDER BY created_at ASC',
      [senderId, receiverId, receiverId, senderId]
    );
    return rows;
  },

  async create(messageData) {
    const { sender_id, receiver_id, item_id, message_text } = messageData;
    const [result] = await db.query(
      'INSERT INTO messages (sender_id, receiver_id, item_id, message_text) VALUES (?, ?, ?, ?)',
      [sender_id, receiver_id, item_id, message_text]
    );
    return result.insertId;
  },
};

module.exports = MessageModel;
