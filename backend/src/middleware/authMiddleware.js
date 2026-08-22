import { verifyToken } from '../utils/jwt.js';
import { userRepository } from '../repositories/index.js';
import { sendError } from '../utils/response.js';

export const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return sendError(res, 'Authentication token missing or invalid.', 'UNAUTHORIZED', 401);
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
      return sendError(res, 'Authentication token required.', 'UNAUTHORIZED', 401);
    }

    const decoded = verifyToken(token);
    if (!decoded || !decoded.id) {
      return sendError(res, 'Invalid or expired token.', 'UNAUTHORIZED', 401);
    }

    const user = await userRepository.findByIdSafe(decoded.id);
    if (!user) {
      return sendError(res, 'User associated with token no longer exists.', 'UNAUTHORIZED', 401);
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      return sendError(res, 'Invalid or expired token.', 'UNAUTHORIZED', 401);
    }
    return sendError(res, 'Authentication failed.', 'UNAUTHORIZED', 401);
  }
};
