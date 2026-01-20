const Issue = require("../models/issue.model");

exports.createIssue = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        message: "Title and description are required",
      });
    }

    const issue = await Issue.create({
      title,
      description,
      createdBy: req.user.userId,
    });

    return res.status(201).json({
      id: issue._id,
      status: issue.status,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to create issue",
    });
  }
};

exports.getIssues = async (req, res) => {
  try {
    const issues = await Issue.find({
      createdBy: req.user.userId,
    }).sort({ createdAt: -1 });

    return res.status(200).json(issues);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch issues",
    });
  }
};

exports.getIssueById = async (req, res) => {
  try {
    const issue = await Issue.findOne({
      _id: req.params.id,
      createdBy: req.user.userId,
    });

    if (!issue) {
      return res.status(404).json({
        message: "Issue not found",
      });
    }

    return res.status(200).json(issue);
  } catch (error) {
    return res.status(400).json({
      message: "Invalid issue ID",
    });
  }
};

exports.resolveIssue = async (req, res) => {
  try {
    const issue = await Issue.findOneAndUpdate(
      {
        _id: req.params.id,
        createdBy: req.user.userId,
      },
      { status: "RESOLVED" },
      { new: true }
    );

    if (!issue) {
      return res.status(404).json({
        message: "Issue not found",
      });
    }

    return res.status(200).json({
      message: "Issue resolved",
    });
  } catch (error) {
    return res.status(400).json({
      message: "Invalid issue ID",
    });
  }
};


