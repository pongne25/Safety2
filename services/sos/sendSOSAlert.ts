import {
  addDoc,
  collection,
  serverTimestamp,
  doc,
  getDoc,
} from "firebase/firestore";

import * as Location from "expo-location";

import { db } from "@/firebase/config";

export interface SOSAlertData {
  contactId: string;
  contactName: string;
  contactPhone?: string;
  contactEmail?: string;
  userId: string;
}

export async function sendSOSAlert(
  data: SOSAlertData
) {
  try {

    // ======================================================
    // RÉCUPÉRER LE PROFIL DE LA PERSONNE QUI ENVOIE LE SOS
    // ======================================================

    const userRef = doc(
      db,
      "users",
      data.userId
    );

    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
      throw new Error(
        "Profil utilisateur introuvable."
      );
    }

    const userData = userSnap.data();

    const firstName =
      userData.firstName || "";

    const lastName =
      userData.lastName || "";

    const senderName =
      `${firstName} ${lastName}`.trim();

    // ======================================================
    // DEMANDER LA POSITION GPS
    // ======================================================

    const { status } =
      await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      throw new Error(
        "Permission de localisation refusée."
      );
    }

    // ======================================================
    // RÉCUPÉRER LA POSITION
    // ======================================================

    const location =
      await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

    const latitude =
      location.coords.latitude;

    const longitude =
      location.coords.longitude;

    // ======================================================
    // DATE / HEURE
    // ======================================================

    const now = new Date();

    // ======================================================
    // CRÉER L'ALERTE
    // ======================================================

    const alertRef = await addDoc(
      collection(db, "alerts"),
      {
        userId: data.userId,

        // --------------------------------------------------
        // INFORMATIONS DE LA PERSONNE QUI ENVOIE LE SOS
        // --------------------------------------------------

        sender: {
          firstName,
          lastName,
          fullName: senderName,
          phone: userData.phone || null,
        },

        // --------------------------------------------------
        // CONTACT QUI DOIT RECEVOIR L'ALERTE
        // --------------------------------------------------

        contactId:
          data.contactId,

        contactName:
          data.contactName,

        contactPhone:
          data.contactPhone || null,

        contactEmail:
          data.contactEmail || null,

        // --------------------------------------------------
        // TYPE D'ALERTE
        // --------------------------------------------------

        type: "SOS",

        status: "active",

        // --------------------------------------------------
        // POSITION
        // --------------------------------------------------

        latitude,

        longitude,

        location: {
          latitude,
          longitude,
        },

        // --------------------------------------------------
        // DATE
        // --------------------------------------------------

        createdAt:
          serverTimestamp(),

        startedAt:
          now.toISOString(),

        // --------------------------------------------------
        // TRACKING
        // --------------------------------------------------

        tracking: {
          enabled: true,

          durationMinutes: 30,

          startedAt:
            now.toISOString(),

          stoppedAt: null,

          status: "active",
        },
      }
    );

    // ======================================================
    // CRÉER LE DOCUMENT QUI VA DÉCLENCHER L'EMAIL
    // ======================================================

    if (data.contactEmail) {

      await addDoc(
        collection(db, "mail"),
        {
          to: data.contactEmail,

          message: {

            subject:
              "🚨 ALERTE SOS - Safety",

            text:
              `ALERTE SOS\n\n` +

              `${senderName} a déclenché une alerte SOS.\n\n` +

              `Contact : ${data.contactName}\n\n` +

              `Position :\n` +
              `Latitude : ${latitude}\n` +
              `Longitude : ${longitude}\n\n` +

              `Date : ${now.toLocaleDateString()}\n` +
              `Heure : ${now.toLocaleTimeString()}\n\n` +

              `📍 Tracking activé pendant 30 minutes.\n\n` +

              `Veuillez contacter la personne immédiatement.`,

            html:
              `
              <div style="font-family: Arial, sans-serif;">

                <h2 style="color:#D90000;">
                  🚨 ALERTE SOS
                </h2>

                <p>
                  <strong>
                    ${senderName}
                  </strong>
                  a déclenché une alerte SOS.
                </p>

                <hr />

                <p>
                  <strong>📞 Contact :</strong>
                  ${data.contactName}
                </p>

                <p>
                  <strong>📍 Position :</strong><br />
                  Latitude : ${latitude}<br />
                  Longitude : ${longitude}
                </p>

                <p>
                  <strong>📅 Date :</strong>
                  ${now.toLocaleDateString()}
                  <br />

                  <strong>⏰ Heure :</strong>
                  ${now.toLocaleTimeString()}
                </p>

                <p>
                  📍 <strong>
                    Tracking activé pendant 30 minutes.
                  </strong>
                </p>

                <p style="color:#D90000;">
                  ⚠️ Veuillez contacter la personne
                  immédiatement.
                </p>

              </div>
              `,
          },
        }
      );

    }

    // ======================================================
    // RETOUR
    // ======================================================

    return {

      alertId:
        alertRef.id,

      latitude,

      longitude,

      createdAt:
        now,

      senderName,

      contactEmail:
        data.contactEmail || null,
    };

  } catch (error) {

    console.error(
      "Erreur création SOS :",
      error
    );

    throw error;
  }
}