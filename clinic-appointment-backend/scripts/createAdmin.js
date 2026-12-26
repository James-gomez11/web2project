require("dotenv").config();
const dns = require("node:dns");
const mongoose = require("mongoose");
const User = require("../src/models/User");

dns.setServers(["1.1.1.1", "8.8.8.8"]);

async function run() {
  try {
    if (!process.env.MONGODB_URI) throw new Error("Set MONGODB_URI in .env first.");
    const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
    if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
      throw new Error("Set ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD in .env.");
    }
    if (ADMIN_PASSWORD.length < 12) throw new Error("Use an admin password of at least 12 characters.");
    await mongoose.connect(process.env.MONGODB_URI);
    const email = ADMIN_EMAIL.toLowerCase().trim();
    const existing = await User.findOne({ email });
    if (existing) {
      console.log(`An account already exists for ${email}. No changes made.`);
    } else {
      await User.create({ name: ADMIN_NAME, email, password: ADMIN_PASSWORD, role: "admin" });
      console.log(`Admin account created: ${email}`);
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}
run();
