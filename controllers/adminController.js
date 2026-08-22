const User = require("../models/User");
const Job = require("../models/Job");
const Service = require("../models/Service");
const Contract = require("../models/Contract");

// Dashboard
exports.dashboard = async (req, res) => {
  try {

    const users = await User.countDocuments();
    const freelancers = await User.countDocuments({
      role: "freelancer",
    });
    const clients = await User.countDocuments({
      role: "client",
    });
    const jobs = await Job.countDocuments();
    const services = await Service.countDocuments();
    const contracts = await Contract.countDocuments();

    res.json({
      users,
      freelancers,
      clients,
      jobs,
      services,
      contracts,
    });

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }
};

// Users
exports.getUsers = async (req, res) => {
  try {

    const users = await User.find().select("-password");

    res.json(users);

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }
};

exports.deleteUser = async (req, res) => {
  try {

    await User.findByIdAndDelete(req.params.id);

    res.json({
      message: "User Deleted Successfully",
    });

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }
};

// Jobs
exports.getJobs = async (req, res) => {
  try {

    const jobs = await Job.find()
      .populate("client", "name email");

    res.json(jobs);

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }
};

exports.deleteJob = async (req, res) => {
  try {

    await Job.findByIdAndDelete(req.params.id);

    res.json({
      message: "Job Deleted Successfully",
    });

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }
};

// Services
exports.getServices = async (req, res) => {
  try {

    const services = await Service.find()
      .populate("freelancer", "name email");

    res.json(services);

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }
};

exports.deleteService = async (req, res) => {
  try {

    await Service.findByIdAndDelete(req.params.id);

    res.json({
      message: "Service Deleted Successfully",
    });

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }
};