const express = require("express");
const authMiddleware = require("../middleware/auth.middleware");
const { getMessagesByIssue } = require("../controllers/message.controller");

const router = express.Router();

// protect message routes
router.use(authMiddleware);

// fetch messages for an issue
router.get("/:issueId", getMessagesByIssue);

module.exports = router;
