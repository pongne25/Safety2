import {
  collection,
  query,
  orderBy,
  onSnapshot,
} from "firebase/firestore";
import { db } from "@/firebase/config";

export interface Message {
  id: string;
  senderId: string;
  text: string;
  createdAt: any;
  type: "text" | "image" | "audio" | "video";
  mediaUri?: string | null;
}

export function obtenirMessages(
  chatId: string,
  callback: (messages: Message[]) => void
) {
  const q = query(
    collection(db, "chats", chatId, "messages"),
    orderBy("createdAt", "asc")
  );
 
  return onSnapshot(q, (snapshot) => {
    const messages: Message[] = snapshot.docs.map((doc) => {
      const data = doc.data();

      return {
        id: doc.id,
        senderId: data.senderId,
        text: data.text ?? "",
        createdAt: data.createdAt,
        type: data.type ?? "text",
        mediaUri: data.mediaUri ?? null,
      };
    });

    callback(messages);
  });
}