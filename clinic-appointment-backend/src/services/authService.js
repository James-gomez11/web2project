const User = require("../models/User");
const createToken = require("../utils/createToken");

async function register({ name, email, password }) {
  const normalizedEmail = email.toLowerCase().trim();
  if (await User.findOne({ email: normalizedEmail })) {
    const error = new Error("An account with this email already exists.");
    error.statusCode = 409;
    throw error;
  }
  const user = await User.create({ name, email: normalizedEmail, password, role: "user" });
  return { user: user.toSafeObject(), token: createToken(user._id) };
}

async function login({ email, password }) {
  const user = await User.findOne({ email: email.toLowerCase().trim() }).select("+password");
  if (!user || !(await user.comparePassword(password))) {
    const error = new Error("Invalid email or password.");
    error.statusCode = 401;
    throw error;
  }
  if (!user.isActive) {
    const error = new Error("This account has been disabled. Contact the clinic.");
    error.statusCode = 403;
    throw error;
  }
  return { user: user.toSafeObject(), token: createToken(user._id) };
}

module.exports = { register, login };
