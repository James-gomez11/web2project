const userService = require("../services/userService");
const asyncHandler = require("../utils/asyncHandler");

exports.getMe = asyncHandler(async (req, res) => {
  res.json({ success: true, user: req.user.toSafeObject() });
});

exports.updateMe = asyncHandler(async (req, res) => {
  const user = await userService.updateProfile(req.user._id, req.body);
  res.json({ success: true, user: user.toSafeObject() });
});

exports.listUsers = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 10));
  const result = await userService.listUsers({ page, limit, search: req.query.search || "" });
  res.json({ success: true, ...result });
});

exports.setUserStatus = asyncHandler(async (req, res) => {
  if (req.user._id.toString() === req.params.id) {
    res.status(400);
    throw new Error("You cannot deactivate your own account.");
  }
  const user = await userService.setUserStatus(req.params.id, req.body.isActive);
  if (!user) { res.status(404); throw new Error("User not found."); }
  res.json({ success: true, user: user.toSafeObject() });
});
