import React, { useEffect, useRef } from 'react';
import { PaperAirplaneIcon } from '@heroicons/react/24/solid';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const dummyMessages: Message[] = [
  { id: 1, text: "Hello! How can I help you today?", sender: 'bot', timestamp: new Date(Date.now() - 100000) },
  { id: 2, text: "I'm looking for the Q1 2024 report.", sender: 'user', timestamp: new Date(Date.now() - 80000) },
  { id: 3, text: "I can help with that. It's available in the document viewer on the right.", sender: 'bot', timestamp: new Date(Date.now() - 60000) },
  { id: 4, text: "Is there anything specific you need to know about the report?", sender: 'bot', timestamp: new Date(Date.now() - 55000) },
  { id: 5, text: "Yes, what are the key performance indicators?", sender: 'user', timestamp: new Date(Date.now() - 30000) },
  { id: 6, text: "The KPIs are listed on page 3. Revenue is up by 15% year-over-year.", sender: 'bot', timestamp: new Date(Date.now() - 10000) },
  { id: 7, text: "Great, thanks!", sender: 'user', timestamp: new Date() },
];

const Chatbot: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, []);

  return (
    <div className="flex flex-col h-full bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-secondary p-4 text-white">
        <h3 className="font-bold text-lg">AI Assistant</h3>
        <p className="text-xs opacity-80">Always here to help</p>
      </div>

      {/* Messages Area */}
      <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto space-y-4 bg-gray-50 dark:bg-gray-900/50">
        {dummyMessages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm shadow-sm ${
                msg.sender === 'user'
                  ? 'bg-primary text-white rounded-br-none'
                  : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 rounded-bl-none border border-gray-100 dark:border-gray-600'
              }`}
            >
              <p>{msg.text}</p>
              <span className={`text-[10px] block mt-1 ${msg.sender === 'user' ? 'text-blue-100' : 'text-gray-400'}`}>
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}
        {/* Fake typing indicator */}
        <div className="flex justify-start animate-pulse">
           <div className="bg-white dark:bg-gray-700 rounded-2xl rounded-bl-none px-4 py-3 border border-gray-100 dark:border-gray-600 flex gap-1">
             <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
             <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
             <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
           </div>
        </div>
      </div>

      {/* Input Area */}
      <div className="p-3 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700">
        <div className="relative">
          <input
            type="text"
            placeholder="Type a message..."
            className="w-full pl-4 pr-12 py-3 bg-gray-100 dark:bg-gray-900 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/50 text-gray-800 dark:text-gray-200"
            disabled
          />
          <button 
             className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-primary hover:bg-primary-hover text-white rounded-lg transition-colors"
             disabled
          >
            <PaperAirplaneIcon className="w-4 h-4" />
          </button>
        </div>
        <p className="text-[10px] text-center text-gray-400 mt-2">
          AI can make mistakes. Consider checking important information.
        </p>
      </div>
    </div>
  );
};

export default Chatbot;
