function notFound(req, res, next) {
  res.status(404);
  res.json({ message: 'Not Found' });
}

function errorHandler(err, req, res, next) {
  const status = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  res.status(status);
  res.json({ message: err.message || 'Server Error' });
}

module.exports = { notFound, errorHandler };

