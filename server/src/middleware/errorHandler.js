export function notFoundHandler(req, res) {
  res.status(404).json({ error: "Endpoint not found" });
}

export function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  const isProduction = process.env.NODE_ENV === "production";
  return res.status(err.statusCode ?? 500).json({
    error: isProduction ? "Unexpected server error" : err.message || "Unexpected server error"
  });
}
