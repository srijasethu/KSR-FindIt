import { notificationRepository } from '../repositories/index.js';
import { sendSuccess, sendError } from '../utils/response.js';

export const getNotifications = async (req, res, next) => {
  try {
    const notifications = await notificationRepository.findByUserId(req.user.id);
    return sendSuccess(res, { notifications });
  } catch (error) {
    next(error);
  }
};

export const markAsRead = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updated = await notificationRepository.markAsRead(id, req.user.id);
    if (!updated) {
      return sendError(res, 'Notification not found.', 'NOT_FOUND', 404);
    }
    return sendSuccess(res, { notification: updated }, 200, 'Notification marked as read.');
  } catch (error) {
    next(error);
  }
};

export const markAllAsRead = async (req, res, next) => {
  try {
    const count = await notificationRepository.markAllAsRead(req.user.id);
    return sendSuccess(res, { count }, 200, 'All notifications marked as read.');
  } catch (error) {
    next(error);
  }
};
