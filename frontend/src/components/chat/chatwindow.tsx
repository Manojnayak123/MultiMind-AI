import { useEffect, useRef } from "react";
import useChat from "../../hooks/useChat";
import MarkdownMessage from "../MarkdownMessage";

export default function ChatWindow() {
  const { messages } = useChat();

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto bg-[#212121] px-6 py-8">
      <div className="mx-auto flex max-w-4xl flex-col gap-6">
        {messages.length === 0 && (
          <div className="mt-24 text-center text-gray-400">
            <h1 className="mb-4 text-4xl font-bold text-white">
              Welcome to MultiMind AI 👋
            </h1>

            <p className="text-lg">
              Ask me anything. I can research, execute Python, search the web,
              analyze code, and much more.
            </p>
          </div>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            className={`max-w-[85%] rounded-2xl px-6 py-5 shadow-lg transition-all duration-300 ${
              message.role === "user"
                ? "ml-auto bg-blue-600 text-white"
                : "mr-auto bg-[#2d2d2d] text-gray-100"
            }`}
          >
            <div className="mb-4 flex items-center gap-2 text-sm font-semibold">
              {message.role === "user" ? (
                <>
                  <span>🧑</span>
                  <span>You</span>
                </>
              ) : (
                <>
                  <span>🤖</span>
                  <span>MultiMind AI</span>
                </>
              )}
            </div>

            {message.role === "assistant" ? (
              <MarkdownMessage content={message.content} />
            ) : (
              <p className="whitespace-pre-wrap wrap-break-word leading-7">
                {message.content}
              </p>
            )}
          </div>
        ))}

        <div ref={bottomRef} />
      </div>
    </div>
  );
}