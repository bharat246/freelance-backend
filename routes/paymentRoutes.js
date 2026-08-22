const router = require("express").Router();

const auth = require("../middleware/authMiddleware");

const {

  createPaymentIntent,

  savePayment,

  getPayments,

} = require("../controllers/paymentController");

router.post("/create-payment-intent", auth, createPaymentIntent);

router.post("/save", auth, savePayment);

router.get("/history", auth, getPayments);

module.exports = router;