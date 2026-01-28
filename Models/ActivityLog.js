const mongoose = require("mongoose");

const logSchema = new mongoose.Schema({
  taskId: mongoose.Schema.Types.ObjectId,
  action: String,
  performedBy: mongoose.Schema.Types.ObjectId,
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model("ActivityLog", logSchema);
q