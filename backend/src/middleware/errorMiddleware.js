import { sendError } from '../utils/response.js';

export const notFound = (req, res, next) => {
  return sendError(res, `Route not found: ${req.method} ${req.originalUrl}`, 'NOT_FOUND', 404);
};

export const errorMiddleware = (err, req, res, next) => {
  console.error('Unhandled Error:', err);

  // Multer Errors
  if (err.name === 'MulterError') {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return sendError(res, 'File size exceeds maximum limit of 5MB.', 'FILE_TOO_LARGE', 400);
    }
    return sendError(res, err.message, 'UPLOAD_ERROR', 400);
  }

  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  const message = err.message || 'An internal server error occurred.';

  return sendError(res, message, 'INTERNAL_SERVER_ERROR', statusCode);
};
