const jwt = require("jsonwebtoken");

module.exports = function createToken(userId) {
  if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET is missing from .env.");
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "1d"
  });
};
