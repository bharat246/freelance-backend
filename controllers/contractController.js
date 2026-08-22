const Contract = require("../models/Contract");

// Create Contract
exports.createContract = async (req, res) => {
  try {

    const contract = await Contract.create(req.body);

    res.status(201).json(contract);

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }
};

// Get All Contracts
exports.getContracts = async (req, res) => {

  try {

    const contracts = await Contract.find()
      .populate("client", "name email")
      .populate("freelancer", "name email");

    res.json(contracts);

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }

};

// Accept Contract
exports.acceptContract = async (req, res) => {

  try {

    const contract = await Contract.findByIdAndUpdate(
      req.params.id,
      {
        status: "Accepted",
      },
      { new: true }
    );

    res.json(contract);

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }

};

// Reject Contract
exports.rejectContract = async (req, res) => {

  try {

    const contract = await Contract.findByIdAndUpdate(
      req.params.id,
      {
        status: "Rejected",
      },
      { new: true }
    );

    res.json(contract);

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }

};

// Complete Contract
exports.completeContract = async (req, res) => {

  try {

    const contract = await Contract.findByIdAndUpdate(
      req.params.id,
      {
        status: "Completed",
      },
      { new: true }
    );

    res.json(contract);

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }

};

// Add Milestone
exports.addMilestone = async (req, res) => {

  try {

    const contract = await Contract.findById(req.params.id);

    contract.milestones.push(req.body);

    await contract.save();

    res.json(contract);

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }

};