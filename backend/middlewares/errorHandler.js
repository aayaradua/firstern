import { logger } from '../utils/logger.js';
import ApiError from '../utils/ApiError.js';

export default (err, req, res, next) => {
  let statusCode = err.statusCode
  let message = err.message || 'Something went wrong';
  let code = err.code || 'INTERNAL_ERROR';

  if (err.name === 'ValidationError') {
    statusCode = 400;
    code = 'VALIDATION_ERROR';
  }
  if (err.name === 'CastError') {
    statusCode = 400;
    code = 'INVALID_ID';
    message = 'Invalid resource ID format';
  }
  if (err.code && err.code === 11000) {
    statusCode = 409;
    code = 'DUPLICATE_KEY';
    message = 'Duplicate resource exists';
  }

  if (process.env.NODE_ENV === 'production' && statusCode === 500) {
    message = 'Internal server error';
  }

  logger.error({
    requestId: req.id,
    method: req.method,
    url: req.originalUrl,
    ip: req.ip,
    statusCode,
    code,
    message: err.message,
    stack: err.stack,
  });

  logger.info("Error handler caught:", statusCode, code, message);


  res.status(statusCode).json({
    success: false,
    error: { message, code, requestId: req.id },
  });
};