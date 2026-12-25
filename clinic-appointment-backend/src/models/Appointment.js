const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
  service: { type: String, required: true, trim: true, maxlength: 100 },
  date: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ },
  time: { type: String, required: true, match: /^([01]\d|2[0-3]):([0-5]\d)$/ },
  reason: { type: String, trim: true, default: "", maxlength: 1000 },
  status: { type: String, enum: ["Pending", "Confirmed", "Cancelled", "Completed"], default: "Pending" },
  adminNote: { type: String, trim: true, default: "", maxlength: 500 }
}, { timestamps: true });

appointmentSchema.index({ doctor: 1, date: 1, time: 1, status: 1 });

module.exports = mongoose.model("Appointment", appointmentSchema);
