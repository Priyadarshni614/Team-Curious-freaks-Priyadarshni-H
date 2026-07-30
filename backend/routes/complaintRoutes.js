const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  createComplaint,
  getAllComplaints,
  getComplaintById,
  updateComplaint,
  deleteComplaint,
} = require("../controllers/complaintController");

// Protected Routes
router.post("/", authMiddleware, createComplaint);
router.get("/", authMiddleware, getAllComplaints);
router.get("/:id", authMiddleware, getComplaintById);
router.put("/:id", authMiddleware, updateComplaint);
router.delete("/:id", authMiddleware, deleteComplaint);

module.exports = router;