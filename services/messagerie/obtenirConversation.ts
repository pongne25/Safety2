import {
  doc,
  getDoc,
} from "firebase/firestore";

import { db } from "@/firebase/config";
import { Conversation } from "@/types/messagerie";

export const obtenirConversation = async (
  conversationId: string
): Promise<Conversation | null> => {
  if (!conversationId) {
    throw new Error(
      "L'identifiant de la conversation est requis."
    );
  }

  const conversationRef = doc(
    db,
    "chats",
    conversationId
  ); 

  const snapshot = await getDoc(conversationRef);

  if (!snapshot.exists()) {
    return null;
  }

  return {
    id: snapshot.id,
    ...snapshot.data(),
  } as Conversation;
};