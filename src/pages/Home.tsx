import React, { useState } from "react";
import Header from '../components/Header';
import { Send, Bot, User as UserIcon, FileText, ZoomIn, ZoomOut, Download, MessageSquare } from "lucide-react";
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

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
      text: "Hey there! Upload a doc and I'll help you analyze it",
      sender: "bot",
      timestamp: new Date(Date.now() - 60000),
    },
    {
      id: 2,
      text: "can you summarize page 3?",
      sender: "user",
      timestamp: new Date(Date.now() - 50000),
    },
    {
      id: 3,
      text: "Sure thing. Page 3 discusses the quarterly revenue breakdown. Want me to pull specific numbers?",
      sender: "bot",
      timestamp: new Date(Date.now() - 40000),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [numPages, setNumPages] = useState<number>(0);
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [scale, setScale] = useState<number>(1.0);
  const [activeTab, setActiveTab] = useState<'chat' | 'pdf'>('chat');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const newMessage: Message = {
      id: messages.length + 1,
      text: inputMessage,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages([...messages, newMessage]);
    setInputMessage("");

    setTimeout(() => {
      const botResponse: Message = {
        id: messages.length + 2,
        text: "Got it. Let me check that section for you...",
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 1200);
  };

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <>
      <Header />
      <div className="lg:hidden bg-white border-b flex">
        <button
          onClick={() => setActiveTab('chat')}
          className={`flex-1 py-3 px-4 flex items-center gap-2 font-semibold ${
            activeTab === 'chat'
              ? 'text-primary border-b-2 border-primary'
              : 'text-gray-600'
          }`}
        >
          <MessageSquare className="h-5 w-5" />
          <span>Chat</span>
        </button>
        <button
          onClick={() => setActiveTab('pdf')}
          className={`flex-1 py-3 px-4 flex items-center gap-2 font-semibold ${
            activeTab === 'pdf'
              ? 'text-primary border-b-2 border-primary'
              : 'text-gray-600'
          }`}
        >
          <FileText className="h-5 w-5" />
          <span>Document</span>
        </button>
      </div>

      <div className="flex flex-col lg:flex-row h-[calc(100vh-80px)] lg:h-[calc(100vh-80px)] bg-gray-50">
        <div className={`${
          activeTab === 'chat' ? 'flex' : 'hidden'
        } lg:flex w-full lg:w-1/3 border-r border-gray-200 flex-col bg-white h-full`}>
          <div className="px-4 sm:px-6 py-4 border-b bg-gradient-to-r from-primary to-complimentary">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
                <Bot className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-white">Chat</h2>
              </div>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"} animate-fade-in`}
              >
                <div
                  className={`flex items-start space-x-2 max-w-[80%] ${
                    message.sender === "user" ? "flex-row-reverse space-x-reverse" : ""
                  }`}
                >
                  <div
                    className={`flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center ${
                      message.sender === "bot"
                        ? "bg-gradient-to-br from-primary to-complimentary"
                        : "bg-gray-300"
                    }`}
                  >
                    {message.sender === "bot" ? (
                      <Bot className="h-5 w-5 text-white" />
                    ) : (
                      <UserIcon className="h-5 w-5 text-gray-600" />
                    )}
                  </div>
                  <div>
                    <div
                      className={`rounded-2xl px-4 py-2 ${
                        message.sender === "bot"
                          ? "bg-gray-100 text-gray-900"
                          : "bg-gradient-to-r from-primary to-complimentary text-white"
                      }`}
                    >
                      <p className="text-sm">{message.text}</p>
                    </div>
                    <p className="text-xs text-gray-500 mt-1 px-2">
                      {formatTime(message.timestamp)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="p-3 sm:p-4 border-t border-gray-200 bg-white">
            <form onSubmit={handleSendMessage} className="flex space-x-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              />
              <button
                type="submit"
                className="px-3 sm:px-4 py-2 sm:py-3 bg-gradient-to-r from-primary to-complimentary text-white rounded-xl hover:shadow-lg transition-all"
              >
                <Send className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
            </form>

          </div>
        </div>

        <div className={`${
          activeTab === 'pdf' ? 'flex' : 'hidden'
        } lg:flex flex-1 flex-col bg-gray-100 h-full`}>
          <div className="px-4 sm:px-6 py-3 sm:py-4 bg-white border-b border-gray-200 flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-lg bg-gradient-to-br from-primary to-complimentary flex items-center justify-center">
                <FileText className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-semibold text-gray-900">Document Viewer</h2>
                <p className="text-xs sm:text-sm text-gray-500">
                  {numPages > 0 ? `Page ${pageNumber} of ${numPages}` : "Loading..."}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-1 sm:space-x-2">
              <button
                onClick={() => setScale(Math.max(0.5, scale - 0.1))}
                className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition-colors"
                title="Zoom Out"
              >
                <ZoomOut className="h-4 w-4 sm:h-5 sm:w-5 text-gray-600" />
              </button>
              <span className="text-xs sm:text-sm text-gray-600 font-medium min-w-[50px] sm:min-w-[60px] text-center">
                {Math.round(scale * 100)}%
              </span>
              <button
                onClick={() => setScale(Math.min(2.0, scale + 0.1))}
                className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition-colors"
                title="Zoom In"
              >
                <ZoomIn className="h-4 w-4 sm:h-5 sm:w-5 text-gray-600" />
              </button>
              <div className="w-px h-6 bg-gray-300 mx-1 sm:mx-2"></div>
              <button
                onClick={() => window.open('/src/resources/sample.pdf', '_blank')}
                className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition-colors"
                title="Download PDF"
              >
                <Download className="h-4 w-4 sm:h-5 sm:w-5 text-gray-600" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-auto p-2 sm:p-4 lg:p-6 flex justify-center">
            <div className="bg-white shadow-2xl rounded-lg overflow-hidden">
              <Document
                file="/src/resources/sample.pdf"
                onLoadSuccess={onDocumentLoadSuccess}
                loading={
                  <div className="flex items-center justify-center h-[600px] w-[500px]">
                    <div className="text-center">
                      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                      <p className="text-gray-600">Loading PDF...</p>
                    </div>
                  </div>
                }
                error={
                  <div className="flex items-center justify-center h-[600px] w-[500px]">
                    <div className="text-center">
                      <FileText className="h-12 w-12 text-red-500 mx-auto mb-4" />
                      <p className="text-gray-600">Failed to load PDF</p>
                      <p className="text-sm text-gray-500 mt-2">Please check if the file exists</p>
                    </div>
                  </div>
                }
              >
                <Page 
                  pageNumber={pageNumber} 
                  scale={scale}
                  renderTextLayer={true}
                  renderAnnotationLayer={true}
                />
              </Document>
            </div>
          </div>
          {numPages > 1 && (
            <div className="px-4 sm:px-6 py-3 sm:py-4 bg-white border-t border-gray-200 flex items-center justify-center space-x-2 sm:space-x-4">
              <button
                onClick={() => setPageNumber(Math.max(1, pageNumber - 1))}
                disabled={pageNumber <= 1}
                className="px-3 sm:px-4 py-2 text-sm sm:text-base bg-gradient-to-r from-primary to-complimentary text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
              >
                Previous
              </button>
              <span className="text-sm sm:text-base text-gray-700 font-medium whitespace-nowrap">
                Page {pageNumber} of {numPages}
              </span>
              <button
                onClick={() => setPageNumber(Math.min(numPages, pageNumber + 1))}
                disabled={pageNumber >= numPages}
                className="px-3 sm:px-4 py-2 text-sm sm:text-base bg-gradient-to-r from-primary to-complimentary text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Home;
