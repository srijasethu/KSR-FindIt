import { sendError } from '../utils/response.js';
import { USER_ROLES } from '../models/constants.js';

export const adminMiddleware = (req, res, next) => {
  if (!req.user || req.user.role !== USER_ROLES.ADMIN) {
    return sendError(res, 'Access denied. Administrator privileges required.', 'FORBIDDEN', 403);
  }
  next();
};
