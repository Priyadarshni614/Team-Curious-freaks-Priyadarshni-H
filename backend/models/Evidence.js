const mongoose = require("mongoose");

const evidenceSchema = new mongoose.Schema(
  {
    evidenceId: {
      type: String,
      required: true,
      unique: true,
    },

    complaint: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Complaint",
      required: true,
    },

    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    evidenceType: {
      type: String,
      enum: [
        "INITIAL_EVIDENCE",
        "PROGRESS_EVIDENCE",
        "RESOLUTION_EVIDENCE",
        "SUPPORTING_EVIDENCE",
      ],
      default: "INITIAL_EVIDENCE",
    },

    fileName: {
      type: String,
      required: true,
    },

    originalName: {
      type: String,
      required: true,
    },

    mimeType: {
      type: String,
      required: true,
    },

    fileSize: {
      type: Number,
      required: true,
    },

    storagePath: {
      type: String,
      required: true,
    },

    fileHash: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: [
        "UPLOADED",
        "VERIFIED",
        "UNDER_ANALYSIS",
        "APPROVED",
        "ARCHIVED",
      ],
      default: "UPLOADED",
    },

    aiAnalysis: {
      category: String,
      priority: String,
      department: String,
      confidence: Number,
      riskLevel: String,
      safetyAdvice: String,
      resolutionSuggestion: String,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Evidence", evidenceSchema);