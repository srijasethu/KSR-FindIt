export const sendSuccess = (res, data = {}, status = 200, message = null) => {
  return res.status(status).json({
    success: true,
    ...(message ? { message } : {}),
    data,
  });
};

export const sendError = (res, message = 'An error occurred', code = 'ERROR', status = 400, details = null) => {
  return res.status(status).json({
    success: false,
    error: {
      code,
      message,
      ...(details ? { details } : {}),
    },
  });
};
