const express = require("express");
const authMiddleware = require("../middleware/auth.middleware");
const {
  createIssue,
  getIssues,
  getIssueById,
  resolveIssue,
} = require("../controllers/issue.controller");

const router = express.Router();

// protect all issue routes
router.use(authMiddleware);

router.post("/", createIssue);
router.get("/", getIssues);
router.get("/:id", getIssueById);
router.patch("/:id/resolve", resolveIssue);

module.exports = router;

