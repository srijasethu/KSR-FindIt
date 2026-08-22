import { notificationRepository } from '../repositories/index.js';

export class NotificationService {
  async createNotification({ userId, title, message, link, type = 'GENERAL', relatedReportId, relatedMatchId }) {
    const notif = {
      id: `notif_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      userId,
      title,
      message,
      link: link || '/notifications',
      type,
      relatedReportId: relatedReportId || null,
      relatedMatchId: relatedMatchId || null,
      read: false,
      createdAt: new Date().toISOString(),
    };

    return notificationRepository.create(notif);
  }

  /**
   * Minimal Notification to Lost Owner (Section 36 & 71)
   * Deliberately hides private photos, secret marks, and exact GPS coordinates!
   */
  async sendMinimalMatchAlertToOwner(lostReport, foundReport, match) {
    if (!lostReport || !lostReport.userId) return null;

    const message = `Someone may have found your "${lostReport.itemName}" near ${foundReport.locationLabel || 'campus'} around ${foundReport.foundTime || 'recently'}. Think it's yours?`;

    return this.createNotification({
      userId: lostReport.userId,
      title: '🔔 Possible Match Found',
      message,
      link: `/messages?lostId=${lostReport.id}&foundId=${foundReport.id}`,
      type: 'MATCH_ALERT',
      relatedReportId: lostReport.id,
      relatedMatchId: match?.id,
    });
  }
}

export const notificationService = new NotificationService();
