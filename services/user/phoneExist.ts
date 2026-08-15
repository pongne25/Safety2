import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "@/firebase/config";

/**
 * Vérifie si un numéro de téléphone existe déjà dans Firestore
 */
export async function phoneExists(
  telephone: string
): Promise<boolean> {

  const usersRef = collection(db, "users");

  const q = query(
    usersRef,
    where("telephone", "==", telephone)
  );

  const snapshot = await getDocs(q);

  return !snapshot.empty;
}