import {
  createUserWithEmailAndPassword,
} from "firebase/auth";

import { auth } from "@/firebase/config";
import { createUser } from "@/services/user/createUser";

export interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
}

export async function register(data: RegisterData) {

  // 1. Créer le compte Firebase Authentication
  const userCredential =
    await createUserWithEmailAndPassword(
      auth,
      data.email,
      data.password
    );

  const firebaseUser = userCredential.user;

  // 2. Créer le profil dans Firestore
  await createUser({
    uid: firebaseUser.uid,
    firstName: data.firstName,
    lastName: data.lastName,
    email: data.email,
    phone: data.phone,
    isOnline: true,
    status: "active",
  });

  // 3. Retourner l'utilisateur Firebase
  return firebaseUser;
}