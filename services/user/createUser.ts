import {
  doc,
  setDoc,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "@/firebase/config";

interface CreateUserData {
  uid: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  isOnline: boolean;
  status: "active" | "suspended";
}

export async function createUser(
  user: CreateUserData
): Promise<void> {

  await setDoc(
    doc(db, "users", user.uid),
    {
      ...user,

      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      lastSeen: serverTimestamp(),
    }
  );

}