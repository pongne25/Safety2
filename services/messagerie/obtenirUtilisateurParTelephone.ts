import {
  collection,
  query,
  where,
  getDocs,
} from "firebase/firestore";
import { db } from "@/firebase/config";

export interface UtilisateurMessagerie {
  uid: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  photoURL?: string;
}

export async function obtenirUtilisateurParTelephone(phone: string) {
  const numero = phone.replace(/\s+/g, "");

  const q = query(
    collection(db, "users"),
    where("phone", "==", numero)
  );

  const snapshot = await getDocs(q);

  if (snapshot.empty) return null;

  const doc = snapshot.docs[0];

  return {
    uid: doc.id,
    ...doc.data(),
  } as UtilisateurMessagerie;
}