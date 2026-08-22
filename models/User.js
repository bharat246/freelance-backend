const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["freelancer", "client"],
      default: "freelancer",
    },

    skills: [
      {
        type: String,
      },
    ],

    bio: {
      type: String,
      default: "",
    },

    location: {
      type: String,
      default: "",
    },

    portfolio: [
      {
        type: String,
      },
    ],

    profileImage: {
      type: String,
      default: "",
    },

    availability: {
      type: Boolean,
      default: true,
    },

    rating: {
      type: Number,
      default: 0,
    },

    totalReviews: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);