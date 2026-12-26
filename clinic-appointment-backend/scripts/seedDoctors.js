require("dotenv").config();
const dns = require("node:dns");
const mongoose = require("mongoose");
const Doctor = require("../src/models/Doctor");

dns.setServers(["1.1.1.1", "8.8.8.8"]);

const doctors = [
  { name: "Dr. Amie Jallow", specialty: "General Practitioner", experience: "8 years", availability: "Mon – Fri" },
  { name: "Dr. Musa Touray", specialty: "Cardiologist", experience: "12 years", availability: "Tue – Sat" },
  { name: "Dr. Fatou Sowe", specialty: "Pediatrician", experience: "6 years", availability: "Mon – Thu" },
  { name: "Dr. Lamin Bah", specialty: "Dental Surgeon", experience: "10 years", availability: "Mon – Fri" }
];

async function run() {
  try {
    if (!process.env.MONGODB_URI) throw new Error("Set MONGODB_URI in .env first.");
    await mongoose.connect(process.env.MONGODB_URI);
    for (const doctor of doctors) {
      await Doctor.updateOne({ name: doctor.name }, { $setOnInsert: doctor }, { upsert: true });
    }
    console.log("Sample doctors inserted (existing records were kept).");
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}
run();
