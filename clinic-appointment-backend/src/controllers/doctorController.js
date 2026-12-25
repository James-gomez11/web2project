const doctorService = require("../services/doctorService");
const asyncHandler = require("../utils/asyncHandler");

exports.getDoctors = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 100));
  const result = await doctorService.listDoctors({
    page, limit, search: req.query.search || "",
    includeInactive: req.user?.role === "admin" && req.query.includeInactive === "true"
  });
  res.json({ success: true, ...result });
});

exports.getDoctor = asyncHandler(async (req, res) => {
  const Doctor = require("../models/Doctor");
  const doctor = await Doctor.findOne({ _id: req.params.id, isActive: true });
  if (!doctor) { res.status(404); throw new Error("Doctor not found."); }
  res.json({ success: true, doctor });
});

exports.createDoctor = asyncHandler(async (req, res) => {
  const { name, specialty } = req.body;
  if (!name || !specialty) {
    res.status(400);
    throw new Error("Doctor name and specialty are required.");
  }
  const doctor = await doctorService.createDoctor(req.body);
  res.status(201).json({ success: true, doctor });
});

exports.updateDoctor = asyncHandler(async (req, res) => {
  const allowed = ["name", "specialty", "experience", "availability", "bio", "isActive"];
  const updates = {};
  allowed.forEach((key) => { if (req.body[key] !== undefined) updates[key] = req.body[key]; });
  const doctor = await doctorService.updateDoctor(req.params.id, updates);
  if (!doctor) { res.status(404); throw new Error("Doctor not found."); }
  res.json({ success: true, doctor });
});

exports.deleteDoctor = asyncHandler(async (req, res) => {
  const doctor = await doctorService.deleteDoctor(req.params.id);
  if (!doctor) { res.status(404); throw new Error("Doctor not found."); }
  res.json({ success: true, message: "Doctor removed from the active directory.", doctor });
});
