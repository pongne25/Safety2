import {
  addDoc,
  collection,
  doc,
  getDoc,
  serverTimestamp,
} from "firebase/firestore";
import * as Location from "expo-location";
import { db } from "@/firebase/config";



interface SendSOSAlertParams {
  contactId: string;
  contactName: string;
  contactPhone: string;
  contactEmail?: string;
  userId: string;
}

export async function sendSOSAlert({
  contactId,
  contactName,
  contactPhone,
  contactEmail,
  userId,
}: SendSOSAlertParams) {
  // Récupérer les informations de l'utilisateur connecté
  const userRef = doc(db, "users", userId);
  const userSnap = await getDoc(userRef);

  if (!userSnap.exists()) {
    throw new Error("Utilisateur introuvable.");
  }

  const userData = userSnap.data();

  // Position GPS actuelle
  const position = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.High,
  });

  const createdAt = new Date();

  // Création du document d'alerte
  const alertRef = await addDoc(collection(db, "alerts"), {
    senderId: userId,
    receiverId: contactId,

    senderName:
      `${userData.firstName ?? ""} ${userData.lastName ?? ""}`.trim(),

    senderPhone: userData.phone ?? "",

    receiverName: contactName,
    receiverPhone: contactPhone,
    receiverEmail: contactEmail ?? "",

    status: "pending",

    createdAt: serverTimestamp(),

    location: {
      latitude: position.coords.latitude,
      longitude: position.coords.longitude,
      address: "",
    },

    audioUrl: null,
    imageUrls: [],
  });

  return {
    alertId: alertRef.id,
    createdAt,
  };
}