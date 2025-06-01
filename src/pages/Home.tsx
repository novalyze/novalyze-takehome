'use client';

import React, { useState, useRef, useEffect } from "react";
import Header from "../components/Header";
import samplePdf from "../resources/sample.pdf";
import PageWrapper from "../components/PageWrapper";


type Message = {
  type: 'user' | 'bot';
  text: string;
};

const Home: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { type: "user", text: "Hi, what's this app?" },
    { type: "bot", text: "This is a demo chat interface for your project." },
    { type: "user", text: "Can I see a sample PDF?" },
    { type: "bot", text: "Yes! It's on the right." },
  ]);
  const [input, setInput] = useState<string>("");
  const bottomRef = useRef<HTMLDivElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setMessages((prev) => [
      ...prev,
      { type: "user", text: input.trim() },
      { type: "bot", text: "This is a dummy response from the assistant." },
    ]);
    setInput("");
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <PageWrapper>
      <Header />
      <div className="flex h-[calc(100vh-4.6rem)] bg-gray-100">
        <div className="w-1/3 bg-white border-r border-gray-200 flex flex-col">
          <div className="p-4 overflow-y-auto flex-1">
            <h3 className="text-xl font-semibold mb-4 text-gray-700">Assistant</h3>
            <div className="space-y-3">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-md text-sm ${
                    msg.type === "user"
                      ? "bg-gray-200 text-gray-800 self-start"
                      : "bg-blue-100 text-blue-900 self-end"
                  }`}
                >
                  {msg.type === "user" ? "👤 " : "🤖 "}
                  {msg.text}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>
          </div>
          <form
            onSubmit={handleSubmit}
            className="p-3 border-t border-gray-200 bg-white"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
              className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </form>
        </div>

        <div className="flex-1 p-4 overflow-y-auto">
          <h3 className="text-xl font-semibold mb-4 text-gray-700">Sample PDF</h3>
          <iframe
            title="Sample PDF"
            src={samplePdf + "#toolbar=0"}
            width="100%"
            height="100%"
            className="rounded h-[calc(100%-2rem)]"
          />
        </div>
      </div>
    </PageWrapper>
  );
};

export default Home;
