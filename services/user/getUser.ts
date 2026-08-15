import { doc, getDoc } from "firebase/firestore";

import { db } from "@/firebase/config";

import { User } from "@/types/user";

export async function getUser(
  uid: string
): Promise<User | null> {

  const snapshot = await getDoc(
    doc(db, "users", uid)
  );

  if (!snapshot.exists()) {
    return null;
  }

  return snapshot.data() as User;
}