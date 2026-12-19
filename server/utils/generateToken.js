const jwt = require("jsonwebtoken");

// The payload only holds the user id. Never put the password or other secrets in a JWT.
const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

module.exports = generateToken;
