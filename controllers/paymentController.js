const Stripe = require("stripe");
const Payment = require("../models/Payment");

const stripe = Stripe(process.env.STRIPE_SECRET);

// Create Stripe Payment Intent
exports.createPaymentIntent = async (req, res) => {

  try {

    const paymentIntent = await stripe.paymentIntents.create({

      amount: req.body.amount * 100,

      currency: "inr",

    });

    res.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
    });

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }

};

// Save Payment
exports.savePayment = async (req, res) => {

  try {

    const payment = await Payment.create(req.body);

    res.status(201).json(payment);

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }

};

// Get Payment History
exports.getPayments = async (req, res) => {

  try {

    const payments = await Payment.find()
      .populate("client", "name")
      .populate("freelancer", "name")
      .populate("contract", "jobTitle");

    res.json(payments);

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }

};