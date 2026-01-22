const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const issueRoutes = require("./routes/issue.routes");
const messageRoutes = require("./routes/message.routes");

const app = express();

app.use(cors()); // ✅ ADD THIS
app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    service: "ResolveX Backend",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/issues", issueRoutes);
app.use("/api/messages", messageRoutes);

module.exports = app;
