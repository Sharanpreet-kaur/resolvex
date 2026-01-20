const { io } = require("socket.io-client");

// 🔴 PASTE A VALID JWT TOKEN HERE (from login API)
const TOKEN = "PASTE_JWT_TOKEN_HERE";

// 🔴 PASTE A VALID ISSUE ID HERE (created by this user)
const ISSUE_ID = "PASTE_ISSUE_ID_HERE";

const socket = io("http://localhost:5000", {
  auth: {
    token: TOKEN,
  },
});

socket.on("connect", () => {
  console.log("Connected to socket server");

  // join issue room
  socket.emit("joinIssue", { issueId: ISSUE_ID });

  // send test message
  socket.emit("sendMessage", {
    issueId: ISSUE_ID,
    content: "Hello from ResolveX real-time chat",
  });
});

socket.on("newMessage", (message) => {
  console.log("New message received:", message);
});

socket.on("disconnect", () => {
  console.log("Socket disconnected");
});
