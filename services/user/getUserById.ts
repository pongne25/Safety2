import { doc, getDoc } from "firebase/firestore";
import { db } from "@/firebase/config";
import { User } from "@/types/user";

export async function getUserById(uid: string): Promise<User | null> {
  const snap = await getDoc(doc(db, "users", uid));

  if (!snap.exists()) return null;

  return snap.data() as User;
}