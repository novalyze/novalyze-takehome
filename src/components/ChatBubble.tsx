import React from "react";

type ChatMessage = {
  id: number;
  sender: "user" | "ai";
  text: string;
};
const ChatBubble: React.FC<{ message: ChatMessage }> = ({ message }) => {
  const isUser = message.sender === "user";

  return (
    <div
      className={`flex items-start gap-3 ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      {/* Avatar (Left for AI, Right for User) */}
      {!isUser && (
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-300 text-xs font-bold">
          AI
        </div>
      )}

      {/* Message Bubble */}
      <div
        className={`max-w-[75%] rounded-xl p-3 text-sm shadow ${
          isUser ? "bg-primary text-white" : "bg-white text-gray-900"
        }`}
      >
        {message.text}
      </div>

      {isUser && (
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
          U
        </div>
      )}
    </div>
  );
};

export default ChatBubble;
