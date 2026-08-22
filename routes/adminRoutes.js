const router = require("express").Router();

const {
  dashboard,
  getUsers,
  deleteUser,
  getJobs,
  deleteJob,
  getServices,
  deleteService,
} = require("../controllers/adminController");

router.get("/dashboard", dashboard);

router.get("/users", getUsers);
router.delete("/users/:id", deleteUser);

router.get("/jobs", getJobs);
router.delete("/jobs/:id", deleteJob);

router.get("/services", getServices);
router.delete("/services/:id", deleteService);

module.exports = router;