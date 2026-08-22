const Service = require("../models/Service");

// Create Service
exports.createService = async (req, res) => {
  try {

    const service = await Service.create({
      title: req.body.title,
      description: req.body.description,
      price: Number(req.body.price),
      category: req.body.category,
      freelancer: req.user.id,
    });

    res.status(201).json(service);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

// Get All Services
exports.getServices = async (req, res) => {
  try {

    const services = await Service.find()
      .populate("freelancer", "name email");

    res.json(services);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};