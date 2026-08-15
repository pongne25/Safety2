import {
  collection,
  doc,
  setDoc,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "@/firebase/config";
import { Contact } from "@/types/contact";

export async function createContact(
  contact: Contact
): Promise<void> {

  const contactRef = doc(
    collection(db, "contacts")
  );

  await setDoc(contactRef, {
    ...contact,

    id: contactRef.id,

    createdAt: serverTimestamp(),
  });
}