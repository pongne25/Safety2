import {

  collection,

  onSnapshot,

  orderBy,

  query,

  where,

} from "firebase/firestore";

import { db } from "@/firebase/config";


export function ecouterAlertes(

  userId: string,

  callback: (alertId: string) => void

) {

  const q = query(

    collection(db, "alerts"),

    where("receiverId", "==", userId),

    where("status", "==", "pending"),

    orderBy("createdAt", "desc")

  );

  return onSnapshot(q, (snapshot) => {

    snapshot.docChanges().forEach((change) => {

      if (change.type === "added") {

        callback(change.doc.id);

      }

    });

  });

}