import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/firebase/config";
import { getUserById } from "@/services/user/getUserById";

export async function login(email: string, password: string) {
  const userCredential = await signInWithEmailAndPassword(
    auth,
    email,
    password
  );

  const profile = await getUserById(userCredential.user.uid);

  return profile;
}