import { useState } from "react";
import type { ReactNode } from "react";

import { ChatContext } from "../context/ChatContext";
import type { Message } from "../types/chat";
import { sendMessage as sendMessageApi } from "../services/chatservice";

interface Props {
  children: ReactNode;
}

export default function ChatProvider({ children }: Props) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: crypto.randomUUID(),
      role: "assistant",
      content: "Hello 👋 I'm MultiMind AI.",
      createdAt: new Date(),
    },
  ]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;

    // Add the user's message immediately
    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: text,
      createdAt: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);

    try {
      // Send the message to the FastAPI backend
      const result = await sendMessageApi(text);

      // Add the assistant's response
      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: result.response,
        createdAt: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Error calling backend:", error);

      // Display an error message if the backend is unavailable
      const errorMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content:
          "❌ Unable to connect to the backend. Please make sure the FastAPI server is running.",
        createdAt: new Date(),
      };

      setMessages((prev) => [...prev, errorMessage]);
    }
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