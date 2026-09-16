import React, {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Easing,
  Alert,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { useContacts } from "@/hooks/useContact";

import ContactSOSModal, {
  SOSContact,
} from "../fonctionsSOS/ContactSOSmodal";

import SOSCountdown from "../fonctionsSOS/SOSCountdown";

import {
  sendSOSAlert,
} from "@/services/sos/sendSOSAlert";

import {
  startSOSTracking,
  stopSOSTracking,
} from "@/services/sos/startSOSTracking";

import SOSTrackingActive from "../fonctionsSOS/SOSTrackingActive";

import { useAuth } from "@/hooks/useAuth";


// ============================================================
// BOUTON SOS
// ============================================================

export default function BoutonSOS() {

  // ==========================================================
  // ANIMATIONS DU BOUTON
  // ==========================================================

  // Cercle pointillé
  const dashedRotate =
    useRef(new Animated.Value(0)).current;

  // Cercle lumineux
  const glowRotate =
    useRef(new Animated.Value(0)).current;

  // Animation du texte SOS
  const sosScale =
    useRef(new Animated.Value(1)).current;


  // ==========================================================
  // CONTACTS SOS
  // ==========================================================

  const [showContacts, setShowContacts] =
    useState(false);

  const [selectedContact, setSelectedContact] =
    useState<SOSContact | null>(null);

  const { contacts } = useContacts();


  // ==========================================================
  // COUNTDOWN SOS
  // ==========================================================

  const [showCountdown, setShowCountdown] =
    useState(false);


  // ==========================================================
  // TRACKING
  // ==========================================================

  const [trackingActive, setTrackingActive] =
    useState(false);

  const [activeAlertId, setActiveAlertId] =
    useState<string | null>(null);


  // ==========================================================
  // UTILISATEUR CONNECTÉ
  // ==========================================================

  const { user } = useAuth();

  const sosRedTimer = useRef<ReturnType<typeof setTimeout> | null>(null);


  // ==========================================================
  // ÉTAT ROUGE DU BOUTON
  //
  // true  = bouton rouge
  // false = bouton bleu normal
  // ==========================================================

  const [sosRed, setSosRed] =
    useState(false);


  // ==========================================================
  // ANIMATIONS PERMANENTES DU BOUTON
  // ==========================================================

  useEffect(() => {

    // --------------------------------------------------------
    // Cercle pointillé tourne
    // --------------------------------------------------------

    Animated.loop(
      Animated.timing(dashedRotate, {
        toValue: 1,
        duration: 6000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();


    // --------------------------------------------------------
    // Cercle lumineux
    // --------------------------------------------------------

    Animated.loop(
      Animated.timing(glowRotate, {
        toValue: 0.3,
        duration: 8000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();


    // --------------------------------------------------------
    // Texte SOS pulse
    // --------------------------------------------------------

    Animated.loop(
      Animated.sequence([

        Animated.timing(sosScale, {
          toValue: 1.25,
          duration: 1000,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),

        Animated.timing(sosScale, {
          toValue: 1,
          duration: 1000,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),

      ])
    ).start();

  }, []);


  // ==========================================================
  // ROTATION DU CERCLE POINTILLÉ
  // ==========================================================

  const dashedRotation =
    dashedRotate.interpolate({

      inputRange: [0, 1],

      outputRange: [
        "0deg",
        "60deg",
      ],

    });


  // ==========================================================
  // CLICK SUR LE BOUTON SOS
  // ==========================================================

  function handleSOS() {

    // Afficher la liste des contacts
    setShowContacts(true);

  }

  


  // ==========================================================
  // ARRÊTER LE TRACKING
  // ==========================================================

  function handleStopTracking() {

    stopSOSTracking();

    setTrackingActive(false);

    setActiveAlertId(null);

    Alert.alert(
      "Tracking arrêté",
      "Le partage de votre position a été arrêté."
    );

    setSosRed(false);


  }


  // ==========================================================
  // RENDU
  // ==========================================================

  return (

    <View style={styles.container}>


      {/* ====================================================
          HALO 1
      ==================================================== */}

      <View
        style={[
          styles.halo1,
          sosRed && styles.haloRed,
        ]}
      >


        {/* ==================================================
            HALO 2
        ================================================== */}

        <View
          style={[
            styles.halo2,
            sosRed && styles.halo2Red,
          ]}
        >


          {/* ================================================
              HALO 3
          ================================================ */}

          <View
            style={[
              styles.halo3,
              sosRed && styles.halo3Red,
            ]}
          >


            {/* ==============================================
                CERCLE LUMINEUX
            ============================================== */}

            <Animated.View
              style={[
                styles.glowCircle,

                // 🔵 bleu normalement
                // 🔴 rouge pendant 10 secondes après l'alerte
                sosRed && styles.glowCircleRed,
              ]}
            />


            {/* ==============================================
                CERCLE POINTILLÉ
            ============================================== */}

            <Animated.View
              style={[
                styles.dashedCircle,

                {
                  transform: [
                    {
                      rotate: dashedRotation,
                    },
                  ],
                },

              ]}
            />


            {/* ==============================================
                BOUTON SOS
            ============================================== */}

            <View style={styles.buttonContainer}>

              <TouchableOpacity
                activeOpacity={0.85}
                style={styles.button}
                onPress={handleSOS}
              >

                <Animated.Text
                  style={[
                    styles.sos,

                    {
                      transform: [
                        {
                          scale: sosScale,
                        },
                      ],
                    },

                  ]}
                >
                  SOS
                </Animated.Text>


                <Text style={styles.press}>
                  Appuyer 3 sec
                </Text>

              </TouchableOpacity>

            </View>

          </View>

        </View>

      </View>


      {/* ====================================================
          MODAL CONTACTS
      ==================================================== */}

      <ContactSOSModal

        visible={showContacts}

        contacts={contacts}

        onClose={() =>
          setShowContacts(false)
        }

        onSelect={(contact) => {

          // Enregistrer le contact choisi
          setSelectedContact(contact);

          // Fermer la liste
          setShowContacts(false);

          // Petit délai avant le countdown
          setTimeout(() => {
            setShowCountdown(true);
          }, 300);

        }}

      />


      {/* ====================================================
          COUNTDOWN SOS
      ==================================================== */}

      <SOSCountdown

        visible={showCountdown}
        // Le son est activé
        playSound={true}


        // ----------------------------------------------------
        // ANNULER
        // ----------------------------------------------------

        onCancel={() => {

          setShowCountdown(false);

          setSelectedContact(null);

        }}


        // ----------------------------------------------------
        // COUNTDOWN TERMINÉ
        //
        // Important :
        // onFinished() est appelé immédiatement.
        // Le bouton reste ensuite rouge 10 secondes.
        // ----------------------------------------------------

        onFinished={async () => {

          // Vérifier le contact
          if (!selectedContact) {
            return;
          }

          if (!selectedContact.userId) {
          Alert.alert(
            "Erreur",
            "Impossible d'identifier le compte Safety du contact."
          );
          return;
        }


          // Vérifier utilisateur
          if (!user?.uid) {

            Alert.alert(
              "Erreur",
              "Utilisateur non connecté."
            );

            return;
          }


          try {

            
            // =================================================
            // BOUTON DEVIENT ROUGE
            // =================================================

            // 🔴 Bouton vin wouj imedyatman
            setSosRed(true);

            // Si te gen yon ansyen timer, anile li
            // if (sosRedTimer.current) {
            //   clearTimeout(sosRedTimer.current);
            // }

            // // ⏱️ Apre 10 secondes sèlman → bouton retounen ble
            // sosRedTimer.current = setTimeout(() => {
            //   setSosRed(false);
            //   sosRedTimer.current = null;
            // }, 10000);


            // ------------------------------------------------
            // CRÉER L'ALERTE
            // ------------------------------------------------

        const result = await sendSOSAlert({

        contactId:
          selectedContact.userId,

        contactName:
          selectedContact.fullName,

        contactPhone:
          selectedContact.phone ?? "",

        contactEmail:
          selectedContact.email,

        userId:
          user.uid,
      });


            // =================================================
            // TRACKING
            //
            // Le tracking démarre sans bloquer l'interface.
            // =================================================

            setActiveAlertId(
              result.alertId
            );

            setTrackingActive(true);


            startSOSTracking(
              user.uid,
              result.alertId
            ).catch((error) => {

              console.error(
                "Erreur tracking :",
                error
              );

            });

            

            // =================================================
            // CONFIRMATION
            // === ==============================================

            Alert.alert(

              "🚨 Alerte envoyée",

              `Contact : ${selectedContact.fullName}\n\n` +

              `Date : ${
                result.createdAt.toLocaleDateString()
              }\n` +

              `Heure : ${
                result.createdAt.toLocaleTimeString()
              }\n\n` +

              `📍 Position enregistrée\n\n` +

              `GPS activé pendant 30 minutes.`

            );

                    // ------------------------------------------------
            // Fermer l'écran countdown
            // ------------------------------------------------

            setShowCountdown(false);



          } catch (error) {

            console.error(
              "Erreur création alerte :",
              error
            );

            Alert.alert(
              "Erreur",
              "Impossible d'envoyer l'alerte."
            );

          }

        }}

      />


      {/* ====================================================
          CARTE TRACKING ACTIVE
      ==================================================== */}

      {trackingActive &&
        selectedContact && (

          <SOSTrackingActive

            contactName={
              selectedContact.fullName
            }

            onStopTracking={
              handleStopTracking
            }

          />

        )}


    </View>

  );

}


// ============================================================
// STYLES
// ============================================================

const styles = StyleSheet.create({

  // ==========================================================
  // CONTAINER
  // ==========================================================

  container: {

    alignItems: "center",

    marginBottom: 15,

    marginTop: -40,

  },


  // ==========================================================
  // HALO 1
  // ==========================================================

  halo1: {

    width: 295,

    height: 295,

    borderRadius: 147,

    borderColor: "#17328b",

    borderWidth: 0.2,

    backgroundColor:
      "rgba(119, 147, 247, 0.06)",

    justifyContent: "center",

    alignItems: "center",

  },


  // ==========================================================
  // HALO 1 ROUGE
  // ==========================================================

  haloRed: {

    borderColor: "#FF3030",

    backgroundColor:
      "rgba(255, 40, 40, 0.08)",

  },


  // ==========================================================
  // HALO 2
  // ==========================================================

  halo2: {

    width: 252,

    height: 252,

    borderRadius: 126,

    backgroundColor:
      "rgba(74,113,255,0.10)",

    justifyContent: "center",

    alignItems: "center",

  },


  // ==========================================================
  // HALO 2 ROUGE
  // ==========================================================

  halo2Red: {

    backgroundColor:
      "rgba(255,40,40,0.12)",

  },


  // ==========================================================
  // HALO 3
  // ==========================================================

  halo3: {

    width: 220,

    height: 220,

    borderRadius: 110,

    backgroundColor:
      "rgba(126,149,230,0.18)",

    justifyContent: "center",

    alignItems: "center",

    position: "relative",

  },


  // ==========================================================
  // HALO 3 ROUGE
  // ==========================================================

  halo3Red: {

    backgroundColor:
      "rgba(255,70,70,0.18)",

  },


  // ==========================================================
  // CERCLE LUMINEUX
  // ==========================================================

  glowCircle: {

    position: "absolute",

    width: 189,

    height: 189,

    borderRadius: 94,

    borderColor: "#d5d6da",

    borderWidth: 2,

    backgroundColor: "#3257D1",

    justifyContent: "center",

    alignItems: "center",

    shadowColor: "#4c6cc4",

    shadowOpacity: 1,

    shadowRadius: 30,

    shadowOffset: {
      width: 0,
      height: 0,
    },

    elevation: 25,

  },


  // ==========================================================
  // CERCLE LUMINEUX ROUGE
  // ==========================================================

  glowCircleRed: {

    backgroundColor: "#D90000",

    borderColor: "#FF5B5B",

    shadowColor: "#FF0000",

    shadowOpacity: 1,

    shadowRadius: 35,

  },


  // ==========================================================
  // CERCLE POINTILLÉ
  // ==========================================================

  dashedCircle: {

    position: "absolute",

    width: 167,

    height: 167,

    borderRadius: 83,

    borderWidth: 2.3,

    borderStyle: "dotted",

    borderColor: "white",

    justifyContent: "center",

    alignItems: "center",

  },


  // ==========================================================
  // BOUTON
  // ==========================================================

  button: {

    width: 145,

    height: 145,

    borderRadius: 75,

    justifyContent: "center",

    alignItems: "center",

  },


  // ==========================================================
  // TEXTE SOS
  // ==========================================================

  sos: {

    color: "#FFF",

    fontSize: 42,

    fontWeight: "500",

    marginTop: 0.5,

    shadowColor: "black",

    shadowOpacity: 1,

    shadowRadius: 30,

    shadowOffset: {
      width: 0,
      height: 0,
    },

    elevation: 25,

  },


  // ==========================================================
  // TEXTE "APPUYER 3 SEC"
  // ==========================================================

  press: {

    marginTop: 4,

    color: "white",

    fontSize: 13,

  },


  // ==========================================================
  // CONTENEUR DU BOUTON
  // ==========================================================

  buttonContainer: {

    position: "absolute",

    width: 189,

    height: 189,

    justifyContent: "center",

    alignItems: "center",

    zIndex: 10,

  },

});