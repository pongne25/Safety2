import {
  collection,
  addDoc,
  doc,
  updateDoc,
  serverTimestamp,
  increment
} from "firebase/firestore";
import { db } from "@/firebase/config";

export async function envoyerMessage(
  chatId: string,
  senderId: string,
  contactUid: string,
  text: string,
  type: "text" | "image" | "audio" | "video" = "text",
  mediaUri?: string
){
  const contenu = text.trim();

if (type === "text" && !contenu) return;

  await addDoc(
    collection(db, "chats", chatId, "messages"),
    {
      senderId,
    text:contenu,
    type,
  mediaUri: mediaUri ?? null,
  createdAt: serverTimestamp(),
    
    }
  );

  

const chatRef = doc(db, "chats", chatId);

await updateDoc(chatRef, {
  lastMessage:
    type === "image"
    ? "📷 Photo"
    : type === "audio"
    ? "🎙️ Audio"
    : type === "video"
    ? "🎥 Vidéo"
    : contenu,
  
  lastMessageAt: serverTimestamp(),
  [`unreadCount.${contactUid}`]: increment(1),
});
}