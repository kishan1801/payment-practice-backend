const jwt = require("jsonwebtoken");

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Unauthorized. No token provided.",
    });
  }

  const token = authHeader.split(" ")[1];

  if (!token || token.trim() === "") {
    return res.status(401).json({
      message: "Unauthorized. Token is empty.",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    req.role = decoded.role;
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res
        .status(401)
        .json({ message: "Token expired. Please log in again." });
    }
    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({ message: "Invalid token." });
    }
    return res.status(401).json({ message: "Authentication failed." });
  }
}

function authorizeRole(role) {
  return function (req, res, next) {
    if (req.role !== role) {
      return res.status(403).json({ message: "Forbidden." });
    }
    next();
  };
}

module.exports = { authMiddleware, authorizeRole };
