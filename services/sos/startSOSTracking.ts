import {
  addDoc,
  collection,
  serverTimestamp,
} from "firebase/firestore";

import * as Location from "expo-location";

import { db } from "@/firebase/config";

let trackingSubscription:
  Location.LocationSubscription | null = null;

export async function startSOSTracking(
  userId: string,
  alertId: string
) {
  try {

    const { status } =
      await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      throw new Error(
        "Permission de localisation refusée."
      );
    }

    /*
     * ==========================================
     * TRACKING
     * ==========================================
     */

    trackingSubscription =
      await Location.watchPositionAsync(
        {
          accuracy:
            Location.Accuracy.High,

          timeInterval: 10000,

          distanceInterval: 10,
        },

        async (location) => {

          try {

            await addDoc(
              collection(
                db,
                "alerts",
                alertId,
                "tracking"
              ),
              {
                userId,

                latitude:
                  location.coords.latitude,

                longitude:
                  location.coords.longitude,

                accuracy:
                  location.coords.accuracy,

                speed:
                  location.coords.speed,

                heading:
                  location.coords.heading,

                timestamp:
                  serverTimestamp(),
              }
            );

          } catch (error) {

            console.error(
              "Erreur tracking :",
              error
            );

          }

        }
      );

    return true;

  } catch (error) {

    console.error(
      "Erreur démarrage tracking :",
      error
    );

    throw error;
  }
}


/*
 * ==========================================
 * ARRÊTER TRACKING
 * ==========================================
 */

export function stopSOSTracking() {

  if (trackingSubscription) {

    trackingSubscription.remove();

    trackingSubscription = null;

  }
}