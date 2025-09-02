import React, { useEffect, useRef, useState } from 'react';
import { ChatMessage } from '../types/chat';

interface ChatWindowProps {
  initialMessages?: ChatMessage[];
  autoReply?: boolean;
}

const defaultMessages: ChatMessage[] = [
  { id: 'm1', role: 'assistant', content: 'Hello! I\'m a friendly AI. Ask me anything.', createdAt: Date.now() - 5000 },
  { id: 'm2', role: 'user', content: 'Show me the embedded PDF on the right.', createdAt: Date.now() - 3000 },
  { id: 'm3', role: 'assistant', content: 'Sure! You can scroll the PDF preview. This chat is only mocked.', createdAt: Date.now() - 2000 }
];

export const ChatWindow: React.FC<ChatWindowProps> = ({ initialMessages = defaultMessages, autoReply = true }) => {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [input, setInput] = useState('');
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg: ChatMessage = { id: crypto.randomUUID(), role: 'user', content: input.trim(), createdAt: Date.now() };
  setMessages((prev: ChatMessage[]) => [...prev, userMsg]);
    setInput('');
    if (autoReply) {
      setTimeout(() => {
  setMessages((prev: ChatMessage[]) => [...prev, { id: crypto.randomUUID(), role: 'assistant', content: 'Static echo: ' + userMsg.content, createdAt: Date.now() }]);
      }, 400);
    }
  }

  return (
  <div className="flex flex-col h-full min-h-0 relative">
      {/* decorative gradient backdrop */}
      <div className="pointer-events-none absolute inset-0 opacity-40 dark:opacity-30 [mask-image:radial-gradient(circle_at_center,black,transparent)] bg-[radial-gradient(ellipse_at_top_left,var(--color-complimentary)_0%,transparent_60%),radial-gradient(ellipse_at_bottom_right,var(--color-complimentary)_0%,transparent_55%)]" />

      {/* header */}
      <div className="relative px-4 py-3 border-b border-gray-200 dark:border-neutral-700 flex items-center justify-between backdrop-blur bg-white/70 dark:bg-neutral-900/60">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary via-secondary to-complimentary flex items-center justify-center text-xs font-bold text-black dark:text-white shadow-inner">AI</div>
          <h1 className="text-base md:text-lg font-semibold text-gray-800 dark:text-gray-100 tracking-tight">Assistant</h1>
        </div>
      </div>

      {/* messages */}
      <div ref={listRef} className="relative flex-1 overflow-y-auto px-3 sm:px-4 py-4 space-y-5 scrollbar-thin">
        {messages.map((m: ChatMessage) => {
          const isUser = m.role === 'user';
          return (
            <div key={m.id} className={`group flex ${isUser ? 'justify-end pl-6' : 'justify-start pr-6'}`}>
              {!isUser && (
                <div className="mt-1 mr-2 h-8 w-8 shrink-0 rounded-full bg-gradient-to-br from-primary to-complimentary dark:text-white flex items-center justify-center text-xs font-bold shadow">
                  AI
                </div>
              )}
              <div className={`max-w-[75%] flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
                <div className={`relative px-4 py-2 text-[13px] leading-relaxed rounded-2xl shadow-sm ring-1 ring-black/5 dark:ring-white/10
                  ${isUser
                    ? 'bg-primary rounded-br-sm'
                    : 'bg-white/90 dark:bg-neutral-800/90 backdrop-blur border border-gray-200/70 dark:border-neutral-600/40 rounded-bl-sm'}
                `}>
                  {m.content}
                </div>
                <span className="mt-1 opacity-0 group-hover:opacity-100 transition text-[10px] font-medium text-gray-500 dark:text-gray-400">
                  {new Date(m.createdAt ?? Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* input bar */}
      <form onSubmit={handleSend} className="relative z-10 p-3 border-t border-gray-200 dark:border-neutral-700 bg-white/80 dark:bg-neutral-900/70 backdrop-blur flex flex-col gap-2">
        <div className="flex gap-2 items-center">
          <div className="relative flex-1">
            <textarea

              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask something about the document..."
              rows={1}
              onInput={(e) => {
                const ta = e.currentTarget; ta.style.height = 'auto'; ta.style.height = Math.min(160, ta.scrollHeight) + 'px';
              }}
              className="w-full resize-none overflow-clip rounded-lg border border-gray-300 dark:border-neutral-600 bg-white/90 dark:bg-neutral-800/80 px-3 py-2 pr-12 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 shadow-sm placeholder:text-gray-400 dark:placeholder:text-gray-500"
            />
            <button
              type="button"
              className="absolute right-2 bottom-2 h-7 w-7 rounded-md flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary/80 transition"
              title="Attach (mock)"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round"><path d="M21.44 11.05 12.97 19.5a6 6 0 0 1-8.49-8.49l8.49-8.48a4 4 0 0 1 5.66 5.65l-8.49 8.49a2 2 0 0 1-2.83-2.83l7.78-7.78"/></svg>
            </button>
          </div>
          <button
            type="submit"
            disabled={!input.trim()}
            className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-primary px-4 py-2 text-sm font-semibold shadow hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 14-7-7 14-2-5-5-2Z"/></svg>
            Send
          </button>
        </div>
        <div className="flex items-center justify-between px-1">
          <span className="text-[10px] uppercase tracking-wider font-medium text-gray-400 dark:text-gray-500">Mock conversation</span>
          <div className="flex gap-3 text-[10px] text-gray-400 dark:text-gray-500">
            <span>Enter to send</span>
            <span>/shift+enter new line</span>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ChatWindow;
