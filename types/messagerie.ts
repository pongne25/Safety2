import { Timestamp } from "firebase/firestore";

export interface Conversation {
  id: string;

  participants: string[];

  lastMessage: string;
  lastMessageAt: Timestamp | null;
  lastMessageSenderId: string | null;

  createdAt: Timestamp | null;
}

export interface Message {
  id: string;

  senderId: string;
  receiverId: string;

  text: string;

  createdAt: Timestamp | null;

  read: boolean;
}