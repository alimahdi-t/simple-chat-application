"use client";

import ChatForm from "@/components/ChatForm";

export default function Home() {
  const handleSendMessage = (message: string) => {
    console.log(message);
  };
  return (
    <div className="flex justify-center mt-24 w-full">
      <div className="w-full max-w-3xl mx-auto">
        <h1 className="mb-4 text-2xl font-bold">Room: 1</h1>
        <div>TODO: add room</div>
        <ChatForm onSendMessage={handleSendMessage} />
      </div>
    </div>
  );
}