"use client";
import { useState } from "react";

interface Props {
  onSendMessage: (message: string) => void;
}

const ChatForm = ({ onSendMessage }: Props) => {
  const [message, setMessage] = useState<string>("");
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() !== "") {
      onSendMessage(message);
      setMessage("");
    }
  };
  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mt-4">
      <input
        type="text"
        className="flex-1 px-4 border-2 border-gray-300 placeholder:text-gray-400 py-2 rounded-lg focus:outline-none"
        placeholder="Type your message here..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <button
        type="submit"
        className="px-4 py-2 text-white rounded-lg bg-blue-500 cursor-pointer"
      >
        send
      </button>
    </form>
  );
};

export default ChatForm;