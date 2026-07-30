const Evidence = require("../models/Evidence");
const Complaint = require("../models/Complaint");
const User = require("../models/User");
const { v4: uuidv4 } = require("uuid");
const fs = require("fs");

// ==========================================
// Upload Evidence
// ==========================================

exports.uploadEvidence = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    const { complaintId, evidenceType } = req.body;

    const complaint = await Complaint.findById(complaintId);

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found",
      });
    }

    const user = await User.findOne({
      firebaseUID: req.user.uid,
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const evidence = await Evidence.create({
      evidenceId: `EVD-${uuidv4().slice(0, 8).toUpperCase()}`,

      complaint: complaint._id,

      uploadedBy: user._id,

      evidenceType:
        evidenceType || "INITIAL_EVIDENCE",

      fileName: req.file.filename,

      originalName: req.file.originalname,

      mimeType: req.file.mimetype,

      fileSize: req.file.size,

      storagePath: req.file.path,
    });

    res.status(201).json({
      success: true,
      message: "Evidence uploaded successfully",
      evidence,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ==========================================
// Get Evidence By Complaint
// ==========================================

exports.getEvidence = async (req, res) => {

  try {

    const evidence = await Evidence.find({
      complaint: req.params.complaintId,
    })
      .populate("uploadedBy", "name email");

    res.status(200).json({
      success: true,
      count: evidence.length,
      evidence,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

// ==========================================
// Delete Evidence
// ==========================================

exports.deleteEvidence = async (req, res) => {

  try {

    const evidence = await Evidence.findById(req.params.id);

    if (!evidence) {
      return res.status(404).json({
        success: false,
        message: "Evidence not found",
      });
    }

    if (fs.existsSync(evidence.storagePath)) {
      fs.unlinkSync(evidence.storagePath);
    }

    await Evidence.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Evidence deleted successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};