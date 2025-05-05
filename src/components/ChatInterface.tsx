
import type React from "react"
import { useState, useRef, useEffect } from "react"
import { PaperAirplaneIcon, PaperClipIcon, FaceSmileIcon } from "@heroicons/react/24/outline"
import { useTheme } from "../context/ThemeContext"

interface Message {
  id: string
  content: string
  sender: "user" | "bot"
  timestamp: Date
}

const initialMessages: Message[] = [
  {
    id: "1",
    content: "Hello! How can I help you today?",
    sender: "bot",
    timestamp: new Date(Date.now() - 1000 * 60 * 5), // 5 minutes ago
  },
  {
    id: "2",
    content: "I need help with analyzing my data.",
    sender: "user",
    timestamp: new Date(Date.now() - 1000 * 60 * 4), // 4 minutes ago
  },
  {
    id: "3",
    content: "Sure, I can help with that. What kind of data are you working with?",
    sender: "bot",
    timestamp: new Date(Date.now() - 1000 * 60 * 3), // 3 minutes ago
  },
  {
    id: "4",
    content: "I have some financial data in CSV format that I need to analyze for trends.",
    sender: "user",
    timestamp: new Date(Date.now() - 1000 * 60 * 2), // 2 minutes ago
  },
  {
    id: "5",
    content:
      "Great! You can upload your CSV file and I can help you analyze it. I can identify patterns, calculate statistics, and generate visualizations based on your data.",
    sender: "bot",
    timestamp: new Date(Date.now() - 1000 * 60), // 1 minute ago
  },
]

const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [newMessage, setNewMessage] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const { theme } = useTheme()
  const isDark = theme === "dark"

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()

    if (newMessage.trim() === "") return

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      content: newMessage,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setNewMessage("")

    // Simulate bot response after a short delay
    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: "I'm analyzing your request. Let me process that information for you.",
        sender: "bot",
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, botMessage])
    }, 1000)
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  return (
    <div className={`flex flex-col h-full rounded-lg overflow-hidden ${isDark ? "bg-[#0f1524]" : "bg-white"}`}>
      <div className={`px-4 py-3 border-b ${isDark ? "bg-[#0f1524] border-[#1a2235]" : "bg-white border-gray-200"}`}>
        <h2 className={`text-lg font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>Novalyze Assistant</h2>
        <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>AI-powered data analyst assistant</p>
      </div>

      <div className={`flex-1 overflow-y-auto p-4 space-y-4 ${isDark ? "bg-[#0f1524]" : "bg-gray-50"}`}>
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[80%] rounded-lg px-4 py-2 ${
                message.sender === "user"
                  ? "bg-purple-600 text-white"
                  : isDark
                    ? "bg-[#1a2235] text-white"
                    : "bg-white text-gray-900 shadow-sm"
              }`}
            >
              <p>{message.content}</p>
              <p
                className={`text-xs mt-1 ${
                  message.sender === "user" ? "text-purple-200" : isDark ? "text-gray-400" : "text-gray-500"
                }`}
              >
                {formatTime(message.timestamp)}
              </p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <form
        onSubmit={handleSendMessage}
        className={`p-4 border-t ${isDark ? "bg-[#0f1524] border-[#1a2235]" : "bg-white border-gray-200"}`}
      >
        <div className="flex items-center space-x-2 relative">
          <button
            type="button"
            className={`p-2 rounded-full cursor-pointer transition-transform active:scale-90 ${
              isDark
                ? "text-gray-400 hover:text-gray-300 hover:bg-[#252e40]"
                : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
            }`}
          >
            <PaperClipIcon className="h-5 w-5" />
            <span className="sr-only">Attach file</span>
          </button>

          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type your message..."
            className={`flex-1 border rounded-full py-2 px-4 focus:outline-none focus:ring-2 focus:ring-purple-500 ${
              isDark ? "border-[#252e40] bg-[#1a2235] text-white" : "border-gray-300 bg-white text-gray-900"
            }`}
          />

          <button
            type="button"
            className={`p-2 rounded-full cursor-pointer transition-transform active:scale-90 ${
              isDark
                ? "text-gray-400 hover:text-gray-300 hover:bg-[#252e40]"
                : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
            }`}
          >
            <FaceSmileIcon className="h-5 w-5" />
            <span className="sr-only">Add emoji</span>
          </button>

          <button
            type="submit"
            className="p-2 rounded-full bg-purple-600 text-white hover:bg-purple-700 absolute right-1 cursor-pointer transition-transform active:scale-90"
          >
            <PaperAirplaneIcon className="h-5 w-5" />
            <span className="sr-only">Send message</span>
          </button>
        </div>
      </form>
    </div>
  )
}

export default ChatInterface
