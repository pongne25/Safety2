import { signOut } from "firebase/auth";
import { auth } from "@/firebase/config";

export async function logout(): Promise<void> {
  await signOut(auth);
}