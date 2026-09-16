import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { auth, db } from "@/firebase/config";
import { obtenirOuCreerConversation } from "./obtenirOuCreerConversation";
import { uploaderImage } from "@/services/media/uploaderImage";

export async function envoyerPhoto(
  contactId: string,
  imageUri: string
) {

const chatId = await obtenirOuCreerConversation(
  auth.currentUser!.uid,
  contactId,
  ""
);
  const imageUrl = await uploaderImage(imageUri);

  await addDoc(
    collection(db, "chats", chatId, "messages"),
    {
      senderId: auth.currentUser?.uid,
      type: "image",
      imageUrl,
      createdAt: serverTimestamp(),
    }
  );
}