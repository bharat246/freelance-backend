const router = require("express").Router();

const auth = require("../middleware/authMiddleware");

const {
  createJob,
  getJobs,
  getMyJobs,
  updateJob,
  deleteJob,
} = require("../controllers/jobController");

router.get("/", getJobs);

router.get("/my-jobs", auth, getMyJobs);

router.post("/", auth, createJob);

router.put("/:id", auth, updateJob);

router.delete("/:id", auth, deleteJob);

module.exports = router;