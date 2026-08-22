import { BaseJsonRepository } from './BaseJsonRepository.js';

export class JsonNotificationRepository extends BaseJsonRepository {
  constructor() {
    super('notifications.json');
  }

  async findByUserId(userId) {
    const notifs = await this.filter((n) => !n.userId || String(n.userId) === String(userId));
    return notifs.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
  }

  async markAsRead(id, userId) {
    const notif = await this.findById(id);
    if (!notif || (notif.userId && String(notif.userId) !== String(userId))) {
      return null;
    }
    return this.update(id, { read: true, readAt: new Date().toISOString() });
  }

  async markAllAsRead(userId) {
    const all = await this.findAll();
    let updatedCount = 0;
    const updated = all.map((n) => {
      if ((!n.userId || String(n.userId) === String(userId)) && !n.read) {
        updatedCount++;
        return { ...n, read: true, readAt: new Date().toISOString() };
      }
      return n;
    });

    if (updatedCount > 0) {
      await this._writeData(updated);
    }
    return updatedCount;
  }
}
