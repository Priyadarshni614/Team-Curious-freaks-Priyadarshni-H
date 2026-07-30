const User = require("../models/User");

// Sync Firebase User with MongoDB
exports.syncUser = async (req, res) => {
  try {
    const { uid, name, email } = req.user;

    let user = await User.findOne({ firebaseUID: uid });

    if (!user) {
      user = await User.create({
        firebaseUID: uid,
        name: name || "User",
        email,
      });
    }

    res.status(200).json({
      success: true,
      message: "User synchronized successfully",
      user,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};