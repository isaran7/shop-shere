// middleware/adminMiddleware.js

// Restricts access to admin-only routes. Must be used after `protect`.
const admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    return next();
  }
  res.status(403);
  throw new Error('Not authorized as an admin');
};

module.exports = { admin };
