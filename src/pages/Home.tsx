import React from "react";
import Header from "../components/Header";
import samplePdf from "../resources/sample.pdf";
import ChatBubble from "../components/ChatBubble";

type ChatMessage = {
  id: number;
  sender: "user" | "ai";
  text: string;
};

const Home: React.FC = () => {
  const chatMessages: ChatMessage[] = [
    {
      id: 1,
      sender: "ai",
      text: "👋 Hi! I can help you understand this document.",
    },
    { id: 2, sender: "user", text: "Can you summarize this PDF?" },
    {
      id: 3,
      sender: "ai",
      text: "Sure! This document explains the fundamentals clearly.",
    },
  ];

  return (
    <>
      <Header />

      {/* Main container height adjusted for header */}
      <div className="flex h-[calc(100vh-120px)] bg-gray-100 p-4 gap-4 overflow-hidden">
        {/* LEFT: Chat Panel */}
        <div className="flex w-1/3 flex-col rounded-2xl bg-white shadow-lg overflow-hidden">
          {/* Chat Header */}
          <div className="border-b p-4 shrink-0">
            <h2 className="text-lg font-semibold text-gray-900">
              AI Assistant
            </h2>
            <p className="text-sm text-gray-500">
              Ask questions about the document
            </p>
          </div>

          {/* Chat Messages*/}
          <div className="flex-1 space-y-4 p-4 bg-gray-50 overflow-hidden">
            {chatMessages.map((message) => (
              <ChatBubble key={message.id} message={message} />
            ))}
          </div>

          {/* Chat Input */}
          <div className="border-t p-4 bg-white shrink-0">
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Ask something..."
                className="flex-1 rounded-full border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button className="rounded-full bg-primary px-4 py-2 text-sm text-white">
                Send
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT: PDF Viewer */}
        <div className="flex w-2/3 flex-col rounded-2xl bg-white shadow-lg overflow-hidden">
          {/* PDF Header */}
          <div className="border-b p-4 shrink-0">
            <h2 className="text-lg font-semibold text-gray-900">
              Document Viewer
            </h2>
            <p className="text-sm text-gray-500">sample.pdf</p>
          </div>

          {/* PDF Content */}
          <div className="flex-1 overflow-hidden p-2">
            <iframe
              src={samplePdf}
              title="PDF Viewer"
              className="h-full w-full rounded-md border"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
