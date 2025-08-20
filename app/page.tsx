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
  const [username, setUsername] = useState("");
  const handleSendMessage = (message: string) => {
    console.log(message);
  };
  return (
    <div className="flex justify-center mt-24 w-full">
      {!joined ? (
        <div className="flex flex-col items-center justify-center"></div>
      ) : (
        <div className="w-full max-w-3xl mx-auto">
          <h1 className="mb-4 text-2xl font-bold">Room: 1</h1>
          <div className="h-[500px] overflow-y-auto p-4 mb-4 bg-gray-200 border-2 border-gray-300 rounded-lg">
            {messages.map((msg, index) => (
              <ChatMessage
                key={index}
                isOwnMessage={msg.sender === username}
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