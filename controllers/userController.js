const User = require("../models/User");
const bcrypt = require("bcryptjs");

// =======================
// Get Logged In User
// =======================

exports.getProfile = async (req, res) => {
  try {

    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json(user);

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }
};

// =======================
// Update Profile
// =======================

exports.updateProfile = async (req, res) => {

  try {

    const {
      name,
      bio,
      skills,
      portfolio,
      location,
    } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      {
        name,
        bio,
        skills,
        portfolio,
        location,
      },
      {
        new: true,
      }
    ).select("-password");

    res.status(200).json({
      message: "Profile Updated Successfully",
      user: updatedUser,
    });

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }

};

// =======================
// Change Password
// =======================

exports.changePassword = async (req, res) => {

  try {

    const {
      oldPassword,
      newPassword,
    } = req.body;

    const user = await User.findById(req.user.id);

    if (!user) {

      return res.status(404).json({
        message: "User not found",
      });

    }

    const match = await bcrypt.compare(
      oldPassword,
      user.password
    );

    if (!match) {

      return res.status(400).json({
        message: "Old Password Incorrect",
      });

    }

    const hashedPassword = await bcrypt.hash(
      newPassword,
      10
    );

    user.password = hashedPassword;

    await user.save();

    res.status(200).json({
      message: "Password Changed Successfully",
    });

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }

};