const authService = require("../services/authService");
const asyncHandler = require("../utils/asyncHandler");

exports.register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    res.status(400);
    throw new Error("Name, email and password are required.");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    res.status(400);
    throw new Error("Please provide a valid email address.");
  }
  if (password.length < 8) {
    res.status(400);
    throw new Error("Password must contain at least 8 characters.");
  }
  const result = await authService.register({ name, email, password });
  res.status(201).json({ success: true, message: "Account created successfully.", ...result });
});

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    res.status(400);
    throw new Error("Email and password are required.");
  }
  const result = await authService.login({ email, password });
  res.json({ success: true, message: "Signed in successfully.", ...result });
});
