import { doc, deleteDoc } from "firebase/firestore";
import { db } from "@/firebase/config";

export async function supprimerDocument(
  collectionName: string,
  documentId: string
) {
  await deleteDoc(doc(db, collectionName, documentId));
}