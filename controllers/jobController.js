const Job = require("../models/Job");

// Create Job
exports.createJob = async (req, res) => {
  try {
    const job = await Job.create({
      title: req.body.title,
      description: req.body.description,
      budget: Number(req.body.budget),
      deadline: req.body.deadline,
      client: req.user.id,
    });

    res.status(201).json({
      message: "Job Created Successfully",
      job,
    });

  } catch (error) {
    console.log("CREATE JOB ERROR:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};


// Get All Jobs
exports.getJobs = async (req, res) => {
  try {

    const jobs = await Job.find()
      .populate("client", "name email")
      .sort({ createdAt: -1 });

    res.json(jobs);

  } catch (error) {

    console.log("GET JOB ERROR:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};


// Get My Jobs
exports.getMyJobs = async (req, res) => {
  try {

    const jobs = await Job.find({
      client: req.user.id,
    }).sort({ createdAt: -1 });

    res.json(jobs);

  } catch (error) {

    console.log("MY JOBS ERROR:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};


// Update Job
exports.updateJob = async (req, res) => {
  try {

    const job = await Job.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    res.json({
      message: "Job Updated Successfully",
      job,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};


// Delete Job
exports.deleteJob = async (req, res) => {
  try {

    const job = await Job.findByIdAndDelete(req.params.id);

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    res.json({
      message: "Job Deleted Successfully",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};