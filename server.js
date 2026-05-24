const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

const rooms = {};

const wordPairs = [
  ["苹果", "香蕉"],
  ["猫", "狗"],
  ["飞机", "火车"],
  ["牛奶", "豆浆"],
  ["汉堡", "披萨"],
];

io.on("connection", (socket) => {
  console.log("用户连接:", socket.id);

  // 加入房间
  socket.on("join-room", ({ roomId, username }) => {
    socket.join(roomId);

    socket.roomId = roomId;

    socket.username = username;

    if (!rooms[roomId]) {
      rooms[roomId] = {
        users: [],
      };
    }

    rooms[roomId].users.push(username);

    io.to(roomId).emit(
      "room-users",
      rooms[roomId].users
    );

    io.to(roomId).emit(
      "chat-message",
      `${username} 加入了房间`
    );
  });

  // 开始游戏
  socket.on("start-game", () => {
    const roomId = socket.roomId;

    if (!roomId) return;

    const room = rooms[roomId];

    if (!room) return;

    const players = room.users;

    if (players.length < 2) {
      return;
    }

    // 随机卧底
    const undercoverIndex = Math.floor(
      Math.random() * players.length
    );

    // 随机词语
    const pair =
      wordPairs[
        Math.floor(
          Math.random() * wordPairs.length
        )
      ];

    const normalWord = pair[0];

    const undercoverWord = pair[1];

    players.forEach((player, index) => {
      const playerSocket = [
        ...io.sockets.sockets.values(),
      ].find(
        (s) =>
          s.username === player &&
          s.roomId === roomId
      );

      if (!playerSocket) return;

      const isUndercover =
        index === undercoverIndex;

      const word = isUndercover
        ? undercoverWord
        : normalWord;

      playerSocket.emit("game-word", {
        word,
        role: isUndercover
          ? "卧底"
          : "普通玩家",
      });
    });

    io.to(roomId).emit(
      "chat-message",
      "游戏开始！"
    );
  });

  // 聊天
  socket.on("chat-message", (msg) => {
    if (!socket.roomId) return;

    io.to(socket.roomId).emit(
      "chat-message",
      `${socket.username}: ${msg}`
    );
  });

  // 断开连接
  socket.on("disconnect", () => {
    const roomId = socket.roomId;

    if (
      roomId &&
      rooms[roomId]
    ) {
      rooms[roomId].users =
        rooms[roomId].users.filter(
          (name) =>
            name !== socket.username
        );

      io.to(roomId).emit(
        "room-users",
        rooms[roomId].users
      );

      io.to(roomId).emit(
        "chat-message",
        `${socket.username} 离开了房间`
      );
    }

    console.log(
      "用户断开:",
      socket.id
    );
  });
});

server.listen(3001, () => {
  console.log(
    "Socket.IO server running on 3001"
  );
});