const jwt = require("jsonwebtoken");
const Issue = require("../models/issue.model");
const Message = require("../models/message.model");

module.exports = (io) => {
  io.on("connection", async (socket) => {
    try {
      const token = socket.handshake.auth?.token;

      if (!token) {
        socket.disconnect();
        return;
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.userId = decoded.userId;

      console.log("Socket connected:", socket.userId);

      // join issue room
      socket.on("joinIssue", async ({ issueId }) => {
        const issue = await Issue.findOne({
          _id: issueId,
          createdBy: socket.userId,
        });

        if (!issue) {
          socket.emit("error", "Unauthorized or invalid issue");
          return;
        }

        socket.join(issueId);
      });

      // send message
      socket.on("sendMessage", async ({ issueId, content }) => {
        if (!content) return;

        const issue = await Issue.findOne({
          _id: issueId,
          createdBy: socket.userId,
        });

        if (!issue) return;

        const message = await Message.create({
          issueId,
          sender: socket.userId,
          content,
        });

        io.to(issueId).emit("newMessage", {
          id: message._id,
          sender: socket.userId,
          content: message.content,
          createdAt: message.createdAt,
        });
      });

      socket.on("disconnect", () => {
        console.log("Socket disconnected:", socket.userId);
      });
    } catch (error) {
      socket.disconnect();
    }
  });
};
