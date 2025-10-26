// middleware/auth.js
function checkRole(role) {
  return (req, res, next) => {
    if (!req.user || req.user.role !== role) {
      return res.status(403).json({ error: "Access denied" });
    }
    next();
  };
}

// Fake authentication middleware (replace with real JWT/session if needed)
function mockAuth(req, res, next) {
  // For demo/testing, allow passing ?userId=1&role=Teacher in query
  const { userId, role } = req.query;
  if (userId && role) req.user = { id: Number(userId), role };
  next();
}

module.exports = { checkRole, mockAuth };

// middleware/auth.js

// Middleware to enforce user roles (Teacher / Student)
module.exports = {
  requireRole: (role) => {
    return (req, res, next) => {
      // The role will come from frontend request body or query
      const userRole = req.body.role || req.query.role;
      if (!userRole) {
        return res.status(401).json({ error: "Role not provided" });
      }
      if (userRole !== role) {
        return res.status(403).json({ error: "Access denied: Insufficient permissions" });
      }
      next();
    };
  },
};
