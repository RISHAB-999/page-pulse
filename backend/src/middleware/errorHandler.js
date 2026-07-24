/**
 * Centralized Error Handling Middleware for Express
 */
function errorHandler(err, req, res, next) {
  // Suppress console error logging during automated test runs for clean test output
  if (process.env.NODE_ENV !== 'test') {
    console.error(`[PagePulse Error] ${err.code || 'UNHANDLED'}: ${err.message}`);
  }

  const statusCode = err.statusCode || 500;
  const errorCode = err.code || 'INTERNAL_SERVER_ERROR';

  res.status(statusCode).json({
    success: false,
    error: {
      code: errorCode,
      message: err.message || 'An unexpected server error occurred.',
      details: err.details || null,
    },
  });
}

module.exports = errorHandler;
