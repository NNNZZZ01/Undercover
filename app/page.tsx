"use client";

import { useEffect, useState } from "react";

import { io } from "socket.io-client";

import JoinRoom from "../components/JoinRoom";

import PlayerList from "../components/PlayerList";

import GameInfo from "../components/GameInfo";

import ChatBox from "../components/ChatBox";

const socket = io(
  "http://localhost:3001"
);

export default function Home() {
  const [joined, setJoined] =
    useState(false);

  const [roomId, setRoomId] =
    useState("");

  const [username, setUsername] =
    useState("");

  const [message, setMessage] =
    useState("");

  const [messages, setMessages] =
    useState<string[]>([]);

  const [users, setUsers] =
    useState<string[]>([]);

  const [word, setWord] =
    useState("");

  const [role, setRole] =
    useState("");

  useEffect(() => {
    socket.on(
      "chat-message",
      (msg) => {
        setMessages((prev) => [
          ...prev,
          msg,
        ]);
      }
    );

    socket.on(
      "room-users",
      (users) => {
        setUsers(users);
      }
    );

    socket.on(
      "game-word",
      (data) => {
        setWord(data.word);

        setRole(data.role);
      }
    );

    return () => {
      socket.off("chat-message");

      socket.off("room-users");

      socket.off("game-word");
    };
  }, []);

  const joinRoom = () => {
    if (!roomId || !username)
      return;

    socket.emit("join-room", {
      roomId,
      username,
    });

    setJoined(true);
  };

  const sendMessage = () => {
    if (!message.trim()) return;

    socket.emit(
      "chat-message",
      message
    );

    setMessage("");
  };

  const startGame = () => {
    socket.emit("start-game");
  };

  if (!joined) {
    return (
      <JoinRoom
        username={username}
        roomId={roomId}
        setUsername={
          setUsername
        }
        setRoomId={setRoomId}
        joinRoom={joinRoom}
      />
    );
  }

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">
        房间：{roomId}
      </h1>

      <PlayerList users={users} />

      <GameInfo
        role={role}
        word={word}
        startGame={startGame}
      />

      <ChatBox
        messages={messages}
        message={message}
        setMessage={setMessage}
        sendMessage={sendMessage}
      />
    </div>
  );
}