import {
  doc,
  updateDoc,
} from "firebase/firestore";

import { db } from "@/firebase/config";
import { Contact } from "@/types/contact";

export async function updateContact(
  contact: Contact
): Promise<void> {

  const contactRef = doc(
    db,
    "contacts",
    contact.id
  );

  await updateDoc(contactRef, {

    fullName: contact.fullName,
    phone: contact.phone,
    email: contact.email ?? "",
    relationship: contact.relationship,
    priority: contact.priority,
    receiveAlerts: contact.receiveAlerts,
    photoURL: contact.photoURL ?? "",

  });
}