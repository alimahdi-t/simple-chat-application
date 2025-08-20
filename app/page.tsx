"use client";

import ChatForm from "@/components/ChatForm";
import { useState } from "react";
import ChatMessage from "@/components/ChatMessage";

export default function Home() {
  const [room, setRoom] = useState("");
  const [joined, setJoined] = useState(false);
  const [messages, SetMessages] = useState<
    { sender: string; message: string }[]
  >([]);
  const [userName, setUserName] = useState("");
  const handleSendMessage = (message: string) => {
    console.log(message);
  };

  const handleJoinRoom = () => {
    if (room && userName) {
      setJoined(true);
    }
  };
  return (
    <div className="flex justify-center mt-24 w-full">
      {!joined ? (
        <div className="flex w-full max-w-3xl mx-auto flex-col items-center">
          <h1 className="mb-4 text-2xl font-bold">Join a Room</h1>
          <input
            type="text"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            placeholder="Enter your username"
            className="w-64 px-4 py-2 mb-4 border-2 border-gray-300 rounded-lg"
          />
          <input
            type="text"
            placeholder="Enter room name"
            value={room}
            onChange={(e) => setRoom(e.target.value)}
            className="w-64 px-4 py-2 mb-4 border-2 border-gray-300 rounded-lg"
          />
          <button
            className="px-4 py-2 text-white bg-blue-500 rounded-lg cursor-pointer"
            onClick={handleJoinRoom}
          >
            Join Room
          </button>
        </div>
      ) : (
        <div className="w-full max-w-3xl mx-auto">
          <h1 className="mb-4 text-2xl font-bold">Room: {room}</h1>
          <div className="h-[500px] overflow-y-auto p-4 mb-4 bg-gray-200 border-2 border-gray-300 rounded-lg">
            {messages.map((msg, index) => (
              <ChatMessage
                key={index}
                isOwnMessage={msg.sender === userName}
                message={msg.message}
                sender={msg.sender}
              />
            ))}
          </div>
          <ChatForm onSendMessage={handleSendMessage} />
        </div>
      )}
    </div>
  );
}