const app = require("./app");
const connectDB = require("./config/db");
require("dotenv").config();

const PORT = process.env.PORT || 5000;

const http = require("http");
const { Server } = require("socket.io");

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

// connect database first
connectDB();

// socket logic
require("./sockets/chat.socket")(io);

server.listen(PORT, () => {
  console.log(`ResolveX server running on port ${PORT}`);
});



