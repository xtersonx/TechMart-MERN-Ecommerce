const errorHandler = (err, req, res, next) => {

  // Handle invalid MongoDB ObjectId
  if (err.name === 'CastError') {
    err.message = 'Resource not found';
    err.statusCode = 404;
  }

  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
};

module.exports = { errorHandler };

