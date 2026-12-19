const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    res.status(401);
    return next(new Error("Not authorized, no token"));
  }

  try {
    const token = header.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id); // password excluded by select:false
    if (!req.user) {
      res.status(401);
      return next(new Error("Not authorized, user no longer exists"));
    }
    next();
  } catch (err) {
    res.status(401);
    next(new Error("Not authorized, token invalid or expired"));
  }
};

module.exports = { protect };
