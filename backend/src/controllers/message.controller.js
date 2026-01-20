const Message = require("../models/message.model");
const Issue = require("../models/issue.model");

exports.getMessagesByIssue = async (req, res) => {
  try {
    const { issueId } = req.params;

    // verify issue ownership
    const issue = await Issue.findOne({
      _id: issueId,
      createdBy: req.user.userId,
    });

    if (!issue) {
      return res.status(404).json({
        message: "Issue not found",
      });
    }

    const messages = await Message.find({ issueId })
      .sort({ createdAt: 1 })
      .populate("sender", "name");

    return res.status(200).json(messages);
  } catch (error) {
    return res.status(400).json({
      message: "Failed to fetch messages",
    });
  }
};
