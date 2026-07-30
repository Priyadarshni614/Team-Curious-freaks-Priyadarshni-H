const mongoose = require("mongoose");

const auditLogSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    complaint: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Complaint",
    },

    evidence: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Evidence",
    },

    action: {
      type: String,
      required: true,
    },

    role: {
      type: String,
    },

    ipAddress: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("AuditLog", auditLogSchema);