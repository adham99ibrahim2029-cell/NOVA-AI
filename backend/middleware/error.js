
function errorHandler(err, req, res, next) {
  console.error("NOVA AI ERROR:", {
    message: err.message,
    path: req.originalUrl,
    method: req.method
  });

  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    error:
      process.env.NODE_ENV === "production"
        ? "An internal server error occurred"
        : err.message
  });
}

module.exports = errorHandler;
