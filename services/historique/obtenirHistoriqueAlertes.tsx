import {
  collection,
  onSnapshot,
  orderBy,
  query,
  where,
} from "firebase/firestore";

import { db } from "@/firebase/config";

export interface HistoriqueAlerte {
  id: string;
  direction: "sent" | "received";
  senderName: string;
  senderPhone: string;
  receiverName: string;
  receiverPhone: string;
  status: "pending" | "viewed" | "closed";
  createdAt: Date | null;
}

export function obtenirHistoriqueAlertes(
  userId: string,
  callback: (data: HistoriqueAlerte[]) => void
) {
  let sent: HistoriqueAlerte[] = [];
  let received: HistoriqueAlerte[] = [];

  const update = () => {
    const merged = [...sent, ...received].sort(
      (a, b) =>
        (b.createdAt?.getTime() ?? 0) -
        (a.createdAt?.getTime() ?? 0)
    );

    callback(merged);
  };

  const unsubscribeSent = onSnapshot(
    query(
      collection(db, "alerts"),
      where("senderId", "==", userId),
      orderBy("createdAt", "desc")
    ),
    (snapshot) => {
      sent = snapshot.docs.map((doc) => {
        const data = doc.data();

        return {
          id: doc.id,
          direction: "sent",
          senderName: data.senderName ?? "",
          senderPhone: data.senderPhone ?? "",
          receiverName: data.receiverName ?? "",
          receiverPhone: data.receiverPhone ?? "",
          status: data.status ?? "pending",
          createdAt: data.createdAt?.toDate() ?? null,
        };
      });

      update();
    }
  );

  const unsubscribeReceived = onSnapshot(
    query(
      collection(db, "alerts"),
      where("receiverId", "==", userId),
      orderBy("createdAt", "desc")
    ),
    (snapshot) => {
      received = snapshot.docs.map((doc) => {
        const data = doc.data();

        return {
          id: doc.id,
          direction: "received",
          senderName: data.senderName ?? "",
          senderPhone: data.senderPhone ?? "",
          receiverName: data.receiverName ?? "",
          receiverPhone: data.receiverPhone ?? "",
          status: data.status ?? "pending",
          createdAt: data.createdAt?.toDate() ?? null,
        };
      });

      update();
    }
  );

  return () => {
    unsubscribeSent();
    unsubscribeReceived();
  };
}