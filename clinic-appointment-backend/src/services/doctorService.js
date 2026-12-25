const Doctor = require("../models/Doctor");

async function listDoctors({ page = 1, limit = 100, search = "", includeInactive = false }) {
  const filter = includeInactive ? {} : { isActive: true };
  if (search) filter.$or = [
    { name: { $regex: search, $options: "i" } },
    { specialty: { $regex: search, $options: "i" } }
  ];
  const [doctors, total] = await Promise.all([
    Doctor.find(filter).sort({ name: 1 }).skip((page - 1) * limit).limit(limit),
    Doctor.countDocuments(filter)
  ]);
  return { doctors, page, pages: Math.ceil(total / limit), total };
}

async function createDoctor(data) {
  return Doctor.create(data);
}
async function updateDoctor(id, data) {
  return Doctor.findByIdAndUpdate(id, data, { new: true, runValidators: true });
}
async function deleteDoctor(id) {
  // Soft delete keeps historical appointment references intact.
  return Doctor.findByIdAndUpdate(id, { isActive: false }, { new: true });
}

module.exports = { listDoctors, createDoctor, updateDoctor, deleteDoctor };
