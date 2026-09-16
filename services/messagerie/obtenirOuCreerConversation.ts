import {
  collection,
  query,
  where,
  getDocs,
  addDoc,
  serverTimestamp,
  arrayUnion,
} from "firebase/firestore";
import { db } from "@/firebase/config";

export async function obtenirOuCreerConversation(
  monUid: string,
  contactUid: string,
  contactName: string

) {
  const q = query(
    collection(db, "chats"),
    where("participants", "array-contains", monUid)
  );

  const snapshot = await getDocs(q);

  const conversation = snapshot.docs.find((doc) => {
    const participants = doc.data().participants || [];
    return participants.includes(contactUid);
  });

  if (conversation) {
    return conversation.id;
  }

const nouveauChat = await addDoc(collection(db, "chats"), {
  participants: [monUid, contactUid],
  contactName,
  createdAt: serverTimestamp(),
  lastMessage: "",
  lastMessageAt: serverTimestamp(),
  unreadCount: {
    [monUid]: 0,
    [contactUid]: 0,
  },
});
  

  return nouveauChat.id;
}