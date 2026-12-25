const appointmentService = require("../services/appointmentService");
const asyncHandler = require("../utils/asyncHandler");

exports.createAppointment = asyncHandler(async (req, res) => {
  const { doctor, service, date, time } = req.body;
  if (!doctor || !service || !date || !time) {
    res.status(400);
    throw new Error("Doctor, service, date and time are required.");
  }
  const appointment = await appointmentService.createAppointment(req.user._id, req.body);
  res.status(201).json({ success: true, message: "Appointment request submitted.", appointment });
});

exports.getAppointments = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 10));
  const result = await appointmentService.listAppointments({
    user: req.user, page, limit, status: req.query.status, date: req.query.date
  });
  res.json({ success: true, ...result });
});

exports.getAppointment = asyncHandler(async (req, res) => {
  const appointment = await appointmentService.getAppointment(req.params.id, req.user);
  if (!appointment) { res.status(404); throw new Error("Appointment not found."); }
  res.json({ success: true, appointment });
});

exports.updateStatus = asyncHandler(async (req, res) => {
  const allowed = ["Pending", "Confirmed", "Cancelled", "Completed"];
  if (!allowed.includes(req.body.status)) {
    res.status(400);
    throw new Error(`Status must be one of: ${allowed.join(", ")}.`);
  }
  const appointment = await appointmentService.updateAppointmentStatus(req.params.id, {
    status: req.body.status, adminNote: req.body.adminNote || ""
  });
  if (!appointment) { res.status(404); throw new Error("Appointment not found."); }
  res.json({ success: true, message: "Appointment updated.", appointment });
});

exports.cancelAppointment = asyncHandler(async (req, res) => {
  const appointment = await appointmentService.cancelAppointment(req.params.id, req.user);
  if (!appointment) { res.status(404); throw new Error("Appointment not found."); }
  res.json({ success: true, message: "Appointment cancelled.", appointment });
});

exports.deleteAppointment = asyncHandler(async (req, res) => {
  const appointment = await appointmentService.deleteAppointment(req.params.id);
  if (!appointment) { res.status(404); throw new Error("Appointment not found."); }
  res.json({ success: true, message: "Appointment permanently deleted." });
});
