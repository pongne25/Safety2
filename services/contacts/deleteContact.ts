import {
  deleteDoc,
  doc,
} from "firebase/firestore";

import { db } from "@/firebase/config";

export async function deleteContact(
  contactId: string
): Promise<void> {

  await deleteDoc(
    doc(
      db,
      "contacts",
      contactId
    )
  );
}