const mongoose = require("mongoose");

const certificateSchema = new mongoose.Schema({
  certificateId: { type: String, unique: true },
  studentName: String,
  domain: String,
  startDate: String,
  endDate: String
});

module.exports = mongoose.model("Certificate", certificateSchema);
