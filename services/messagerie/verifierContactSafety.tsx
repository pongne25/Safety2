import {
  collection,
  query,
  where,
  getDocs,
} from "firebase/firestore";
import { db } from "@/firebase/config";

export async function verifierContactSafety(phone: string) {
  const numero = phone.replace(/\s+/g, "");

  const q = query(
    collection(db, "users"),
    where("phone", "==", numero)
  );

  const snapshot = await getDocs(q);

  return !snapshot.empty;
}