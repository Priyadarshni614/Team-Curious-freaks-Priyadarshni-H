const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {
  uploadEvidence,
  getEvidence,
  deleteEvidence,
} = require("../controllers/evidenceController");

// Upload Evidence
router.post(
  "/upload",
  authMiddleware,
  upload.single("file"),
  uploadEvidence
);

// Get Evidence by Complaint
router.get(
  "/:complaintId",
  authMiddleware,
  getEvidence
);

// Delete Evidence
router.delete(
  "/:id",
  authMiddleware,
  deleteEvidence
);

module.exports = router;