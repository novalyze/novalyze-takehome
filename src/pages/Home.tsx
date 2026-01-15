import React, { useState, useRef, useEffect } from "react";
import Header from "../components/Header";
import PageTransition from "../components/PageTransition";
import { PaperAirplaneIcon } from "@heroicons/react/24/solid";
import samplePDF from "../resources/sample.pdf";

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

const Home: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm your AI assistant. How can I help you analyze this document today?",
      sender: "bot",
      timestamp: new Date(Date.now() - 120000),
    },
    {
      id: 2,
      text: "Can you help me understand the key points in this PDF?",
      sender: "user",
      timestamp: new Date(Date.now() - 60000),
    },
    {
      id: 3,
      text: "Of course! I can help you analyze the document. The PDF contains important information about the project requirements. Would you like me to summarize specific sections?",
      sender: "bot",
      timestamp: new Date(Date.now() - 30000),
    },
  ]);

  const [inputMessage, setInputMessage] = useState("");
  const [pdfLoading, setPdfLoading] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  useEffect(() => {
    const timer = setTimeout(() => setPdfLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: inputMessage,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");

    setTimeout(() => {
      const botMessage: Message = {
        id: messages.length + 2,
        text: "I understand your question. This is a demo response showing how the chat interface works.",
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 1000);
  };

  const formatTime = (date: Date) =>
    date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });

  return (
    <>
      <Header />
      <PageTransition>
        <div className="flex h-[calc(100vh-80px)] bg-gray-background-light transition-colors duration-300">
          {/* Chat Section */}
          <div className="w-1/3 flex flex-col border-r border-gray-300 bg-white">
            <div className="border-b bg-gradient-to-r from-primary to-complimentary p-4">
              <h2 className="text-xl font-bold text-white">AI Assistant</h2>
              <p className="text-sm text-white/80">
                Ask me anything about the document
              </p>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.sender === "user" ? "justify-end" : "justify-start"
                  } animate-fadeIn`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                      message.sender === "user"
                        ? "bg-primary text-white rounded-br-sm"
                        : "bg-gray-100 text-gray-900 rounded-bl-sm"
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                    <p
                      className={`text-xs mt-1 ${
                        message.sender === "user"
                          ? "text-white/70"
                          : "text-gray-500"
                      }`}
                    >
                      {formatTime(message.timestamp)}
                    </p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="border-t bg-white p-4">
              <form onSubmit={handleSendMessage} className="flex gap-2">
                <input
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 rounded-full border px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20"
                />
                <button
                  type="submit"
                  className="rounded-full bg-primary p-2.5 text-white hover:bg-primary/90 transform hover:scale-105"
                >
                  <PaperAirplaneIcon className="h-5 w-5" />
                </button>
              </form>
              <p className="mt-2 text-xs text-gray-500 text-center">
                Demo chat interface with dummy responses
              </p>
            </div>
          </div>

          {/* PDF Viewer */}
          <div className="flex-1 flex flex-col bg-gray-background-light">
            <div className="border-b bg-white p-4 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900">
                Document Viewer
              </h2>
              <p className="text-sm text-gray-600">sample.pdf</p>
            </div>

            <div className="flex-1 p-4">
              <div className="h-full rounded-lg shadow-2xl bg-white relative">
                {pdfLoading && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="w-20 h-20 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                    <p className="mt-4 text-gray-600">Loading PDF...</p>
                  </div>
                )}
                <iframe
                  src={samplePDF}
                  className={`w-full h-full transition-opacity ${
                    pdfLoading ? "opacity-0" : "opacity-100"
                  }`}
                  title="PDF Viewer"
                  onLoad={() => setPdfLoading(false)}
                  style={{ border: "none" }}
                />
              </div>
            </div>
          </div>
        </div>
      </PageTransition>
    </>
  );
};

export default Home;
