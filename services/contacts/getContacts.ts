import {
  collection,
  getDocs,
  query,
  where,
} from "firebase/firestore";

import { db } from "@/firebase/config";
import { Contact } from "@/types/contact";

export async function getContacts(
  ownerId: string
): Promise<Contact[]> {

  const contactsRef = collection(
    db,
    "contacts"
  );

  const q = query(
    contactsRef,
    where("ownerId", "==", ownerId)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((document) => ({
    ...document.data(),
    id: document.id,
  })) as Contact[];
}