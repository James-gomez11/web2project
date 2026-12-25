const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  specialty: { type: String, required: true, trim: true, maxlength: 100 },
  experience: { type: String, trim: true, default: "New", maxlength: 50 },
  availability: { type: String, trim: true, default: "Contact clinic", maxlength: 120 },
  bio: { type: String, trim: true, default: "", maxlength: 1000 },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model("Doctor", doctorSchema);
