const User = require("../models/User");

async function listUsers({ page = 1, limit = 10, search = "" }) {
  const filter = search ? {
    $or: [
      { name: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } }
    ]
  } : {};
  const [users, total] = await Promise.all([
    User.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
    User.countDocuments(filter)
  ]);
  return { users: users.map((user) => user.toSafeObject()), page, pages: Math.ceil(total / limit), total };
}

async function updateProfile(userId, updates) {
  const allowed = {};
  if (updates.name !== undefined) allowed.name = updates.name;
  if (updates.phone !== undefined) allowed.phone = updates.phone;
  const user = await User.findByIdAndUpdate(userId, allowed, { new: true, runValidators: true });
  return user;
}

async function setUserStatus(userId, isActive) {
  const user = await User.findByIdAndUpdate(userId, { isActive }, { new: true, runValidators: true });
  return user;
}

module.exports = { listUsers, updateProfile, setUserStatus };
