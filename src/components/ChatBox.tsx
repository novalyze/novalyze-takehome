import React, { useState } from 'react';
import ChatMessage from './ChatMessage';

const ChatBox: React.FC = () => {
  const [messages, setMessages] = useState([
    {
      message: 'Hello! I am Novalyze AI. How can I assist you with your PDF analysis today?',
      isUser: false,
      timestamp: '10:00 AM'
    },
    {
      message: 'Can you summarize the key findings from the provided PDF document?',
      isUser: true,
      timestamp: '10:01 AM'
    },
    {
      message: 'Certainly! The PDF highlights significant growth in Q3 revenue, primarily driven by new market expansions. It also points out a slight decrease in operational efficiency due to increased raw material costs.',
      isUser: false,
      timestamp: '10:02 AM'
    },
    {
      message: 'What are the main challenges identified in the report?',
      isUser: true,
      timestamp: '10:03 AM'
    },
    {
      message: 'The report identifies two main challenges: fluctuating supply chain costs and intense competition in emerging markets. It suggests strategic partnerships as a potential solution.',
      isUser: false,
      timestamp: '10:04 AM'
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const handleSendMessage = () => {
    if (inputMessage.trim() !== '') {
      const newMessage = {
        message: inputMessage,
        isUser: true,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages([...messages, newMessage]);
      setInputMessage('');
    }
  };

  return (
    <div className="flex h-full flex-col bg-white rounded-lg shadow-md">
      <div className="border-b p-4">
        <h2 className="text-lg font-semibold">Chat Assistant</h2>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4">
        {messages.map((msg, index) => (
          <ChatMessage
            key={index}
            message={msg.message}
            isUser={msg.isUser}
            timestamp={msg.timestamp}
          />
        ))}
      </div>

      <div className="border-t p-4">
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Type your message..."
            className="flex-1 rounded-full border border-gray-300 px-4 py-2 focus:border-primary focus:outline-none"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                handleSendMessage();
              }
            }}
          />
          <button className="rounded-full bg-primary p-2 text-white hover:bg-primary-dark" onClick={handleSendMessage}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="h-6 w-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatBox;