import { createContext } from "react";
import type { Message } from "../types/chat";

export interface ChatContextType {
  messages: Message[];
  sendMessage: (text: string) => void;
}

export const ChatContext = createContext<ChatContextType | null>(null);