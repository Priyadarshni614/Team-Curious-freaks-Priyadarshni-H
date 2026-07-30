const Complaint = require("../models/Complaint");
const User = require("../models/User");
const { v4: uuidv4 } = require("uuid");

// Create Complaint
exports.createComplaint = async (req, res) => {
  try {
    // Find logged-in user from MongoDB
    const user = await User.findOne({
      firebaseUID: req.user.uid,
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found. Please sync your account first.",
      });
    }

    const complaint = await Complaint.create({
      complaintId: `CMP-${uuidv4().slice(0, 8).toUpperCase()}`,
      student: user._id,
      title: req.body.title,
      description: req.body.description,
      category: req.body.category,
      priority: req.body.priority,
      location: req.body.location,
    });

    res.status(201).json({
      success: true,
      message: "Complaint created successfully",
      complaint,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Complaints
exports.getAllComplaints = async (req, res) => {
  try {

    const complaints = await Complaint.find()
      .populate("student", "name email")
      .populate("assignedStaff", "name email");

    res.status(200).json({
      success: true,
      count: complaints.length,
      complaints,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// Get Complaint by ID
exports.getComplaintById = async (req, res) => {

  try {

    const complaint = await Complaint.findById(req.params.id)
      .populate("student", "name email")
      .populate("assignedStaff", "name email");

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found",
      });
    }

    res.status(200).json({
      success: true,
      complaint,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// Update Complaint
exports.updateComplaint = async (req, res) => {

  try {

    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Complaint updated successfully",
      complaint,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

// Delete Complaint
exports.deleteComplaint = async (req, res) => {

  try {

    const complaint = await Complaint.findByIdAndDelete(req.params.id);

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Complaint deleted successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};