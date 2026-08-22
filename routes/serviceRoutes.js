const router = require("express").Router();

const auth = require("../middleware/authMiddleware");

const {
  createService,
  getServices,
} = require("../controllers/serviceController");

router.post("/", auth, createService);

router.get("/", getServices);

module.exports = router;