import {
  collection,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "@/firebase/config";

interface PositionGPS {
  latitude: number;
  longitude: number;
}

interface CreerAlerteParams {
  senderId: string;
  receiverId: string;
  senderName: string;
  senderPhone: string;
  position: PositionGPS;
}

export async function creerAlerte({
  senderId,
  receiverId,
  senderName,
  senderPhone,
  position,
}: CreerAlerteParams) {

  const docRef = await addDoc(collection(db, "alerts"), {

    senderId,
    receiverId,

    senderName,
    senderPhone,

    status: "pending",

    createdAt: serverTimestamp(),

    location: {
      latitude: position.latitude,
      longitude: position.longitude,
      address: "",
    },

    audioUrl: null,
    imageUrls: [],
  });

  return docRef.id;
}