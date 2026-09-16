import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
  getDoc,
  doc,
} from "firebase/firestore";
import { db } from "@/firebase/config";

export interface Conversation {
  id: string;
  contactUid: string;
  lastMessage: string;
  contactName: string;
  lastMessageAt: any;
  firstName?: string;
  lastName?: string;
  phone?: string;
  photoURL?: string;
  unreadCount: number;
}

export function obtenirConversations(
  monUid: string,
  callback: (data: Conversation[]) => void
) {
  const q = query(
    collection(db, "chats"),
    where("participants", "array-contains", monUid),
    orderBy("lastMessageAt", "desc")
  );

  return onSnapshot(q, async (snapshot) => {
    const conversations = await Promise.all(
      snapshot.docs.map(async (chat) => {
        const data = chat.data();

        const contactUid = data.participants.find(
          (uid: string) => uid !== monUid
        );

        const userSnap = await getDoc(doc(db, "users", contactUid));

        const user = userSnap.exists() ? userSnap.data() : {};
        

        return {
          id: chat.id,
          contactUid,
          lastMessage: data.lastMessage || "",
          lastMessageAt: data.lastMessageAt,
          contactName: data.contactName || "inconnu",
          firstName: user.firstName,
          lastName: user.lastName,
          phone: user.phone,
          photoURL: user.photoURL,
          unreadCount: data.unreadCount?.[monUid] || 0,

        };
      })
    );

    callback(conversations);
  });
}