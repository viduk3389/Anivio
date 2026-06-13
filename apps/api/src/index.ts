import http from "http";
import { Server } from "socket.io";
import mongoose from "mongoose";
import app from "./app";
import dotenv from "dotenv";
dotenv.config();

const port = Number(process.env.API_PORT ?? 4000);
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: (process.env.CORS_ORIGINS ?? "*").split(",") }
});

io.of("/party").on("connection", (socket) => {
  socket.on("join_room", (roomId: string) => socket.join(roomId));
  socket.on("leave_room", (roomId: string) => socket.leave(roomId));
  socket.on("chat_message", (msg: { roomId: string; text: string; user: string }) => {
    socket.to(msg.roomId).emit("chat_message", msg);
  });
  socket.on("play", (payload: { roomId: string; positionMs: number }) => {
    socket.to(payload.roomId).emit("play", payload);
  });
  socket.on("pause", (payload: { roomId: string; positionMs: number }) => {
    socket.to(payload.roomId).emit("pause", payload);
  });
  socket.on("seek", (payload: { roomId: string; positionMs: number }) => {
    socket.to(payload.roomId).emit("seek", payload);
  });
});

async function start() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is required");
  await mongoose.connect(uri);
  server.listen(port, () => console.log(`API listening on :${port}`));
}

start().catch((e) => {
  console.error(e);
  process.exit(1);
});
