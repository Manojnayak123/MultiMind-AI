import {
  createContext,
  useContext,
  useState,
} from "react";

import type { ReactNode } from "react";

export interface Message {
  role: "user" | "assistant";
  content: string;
}

interface ChatContextType {
  messages: Message[];
  sendMessage: (text: string) => void;
}

const ChatContext = createContext<ChatContextType | undefined>(
  undefined
);

export function ChatProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello 👋 I'm MultiMind AI.",
    },
  ]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMessage = {
      role: "user" as const,
      content: text,
    };

    const assistantMessage = {
      role: "assistant" as const,
      content: "This is a demo response.",
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
      assistantMessage,
    ]);
  };

  return (
    <ChatContext.Provider
      value={{
        messages,
        sendMessage,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const context = useContext(ChatContext);

  if (!context) {
    throw new Error(
      "useChat must be used inside ChatProvider"
    );
  }

  return context;
}