const dns = require("node:dns");
const mongoose = require("mongoose");

// Some Windows DNS configurations return malformed SRV responses to Node.
// Atlas SRV discovery works reliably when Node uses public DNS resolvers.
dns.setServers(["1.1.1.1", "8.8.8.8"]);

async function connectDB() {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is missing. Add it to your .env file.");
  }
  mongoose.set("strictQuery", true);
  const connection = await mongoose.connect(process.env.MONGODB_URI);
  console.log(`MongoDB connected: ${connection.connection.host}`);
  return connection;
}

module.exports = connectDB;
