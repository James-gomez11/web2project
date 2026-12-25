const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");

function isPastDate(date, time) {
  const requested = new Date(`${date}T${time}:00`);
  return Number.isNaN(requested.getTime()) || requested <= new Date();
}

async function createAppointment(userId, data) {
  const doctor = await Doctor.findOne({ _id: data.doctor, isActive: true });
  if (!doctor) {
    const error = new Error("The selected doctor was not found or is unavailable.");
    error.statusCode = 404;
    throw error;
  }
  if (isPastDate(data.date, data.time)) {
    const error = new Error("Please choose a future appointment date and time.");
    error.statusCode = 400;
    throw error;
  }
  const conflict = await Appointment.findOne({
    doctor: data.doctor, date: data.date, time: data.time,
    status: { $in: ["Pending", "Confirmed"] }
  });
  if (conflict) {
    const error = new Error("That doctor already has an appointment at the selected time.");
    error.statusCode = 409;
    throw error;
  }
  return Appointment.create({ ...data, patient: userId });
}

async function listAppointments({ user, page = 1, limit = 10, status, date }) {
  const filter = user.role === "admin" ? {} : { patient: user._id };
  if (status) filter.status = status;
  if (date) filter.date = date;
  const [appointments, total] = await Promise.all([
    Appointment.find(filter).populate("patient", "name email phone")
      .populate("doctor", "name specialty experience availability")
      .sort({ date: -1, time: -1 }).skip((page - 1) * limit).limit(limit),
    Appointment.countDocuments(filter)
  ]);
  return { appointments, page, pages: Math.ceil(total / limit), total };
}

async function getAppointment(id, user) {
  const appointment = await Appointment.findById(id)
    .populate("patient", "name email phone")
    .populate("doctor", "name specialty experience availability");
  if (!appointment) return null;
  if (user.role !== "admin" && appointment.patient._id.toString() !== user._id.toString()) {
    const error = new Error("You cannot view another patient's appointment.");
    error.statusCode = 403;
    throw error;
  }
  return appointment;
}

async function updateAppointmentStatus(id, { status, adminNote }) {
  return Appointment.findByIdAndUpdate(id, { status, adminNote }, { new: true, runValidators: true })
    .populate("patient", "name email").populate("doctor", "name specialty");
}

async function cancelAppointment(id, user) {
  const appointment = await Appointment.findById(id);
  if (!appointment) return null;
  if (user.role !== "admin" && appointment.patient.toString() !== user._id.toString()) {
    const error = new Error("You cannot cancel another patient's appointment.");
    error.statusCode = 403;
    throw error;
  }
  if (["Completed", "Cancelled"].includes(appointment.status)) {
    const error = new Error("This appointment can no longer be cancelled.");
    error.statusCode = 400;
    throw error;
  }
  appointment.status = "Cancelled";
  await appointment.save();
  return appointment;
}

async function deleteAppointment(id) {
  return Appointment.findByIdAndDelete(id);
}

module.exports = {
  createAppointment, listAppointments, getAppointment,
  updateAppointmentStatus, cancelAppointment, deleteAppointment
};
