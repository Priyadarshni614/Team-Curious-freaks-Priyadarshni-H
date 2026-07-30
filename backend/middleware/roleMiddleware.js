const roleMiddleware = (roles = []) => (req, res, next) => {
  next();
};

module.exports = roleMiddleware;
