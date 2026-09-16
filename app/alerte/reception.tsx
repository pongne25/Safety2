import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Stack, router, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/firebase/config";
import {
  useAudioPlayer,
  useAudioPlayerStatus,
} from "expo-audio";

interface Alerte {
  senderName: string;
  senderPhone: string;
}

export default function ReceptionAlerte() {
  const { alertId } = useLocalSearchParams();

  const [alerte, setAlerte] = useState<Alerte | null>(null);

  useEffect(() => {
    chargerAlerte();
  }, []);

  async function chargerAlerte() {
    if (!alertId) return;

    const snap = await getDoc(doc(db, "alerts", String(alertId)));

    if (!snap.exists()) return;

    setAlerte(snap.data() as Alerte);
  }


  const player = useAudioPlayer(
  require("../../assets/sounds/alarmSound.wav")
);

const playerStatus = useAudioPlayerStatus(player);

useEffect(() => {
  try {
    player.loop = true;
    player.volume = 1;
    player.play();
  } catch (error) {
    console.log("Erreur son alerte :", error);
  }

  return () => {
    try {
      player.pause();
      player.seekTo(0);
    } catch {}
  };
}, []);

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />

      <View style={styles.container}>
        <Text style={styles.title}>ALERTE</Text>

        <View style={styles.sosCircle}>
          <Ionicons
            name="warning"
            size={52}
            color="#FFFFFF"
          />

          <Text style={styles.sosText}>SOS</Text>
        </View>

        <Text style={styles.message}>
          Vous avez reçu une alerte d'urgence.
        </Text>

        <Text style={styles.name}>
          {alerte?.senderName ?? "Chargement..."}
        </Text>

        <Text style={styles.phone}>
          {alerte?.senderPhone ?? ""}
        </Text>

        <TouchableOpacity
          style={styles.button}
         onPress={() => {
          player.pause();
          player.seekTo(0);

          router.push({
            pathname: "/alerte/details",
            params: { alertId: String(alertId) },
          });
        }}
        >
          <Text style={styles.buttonText}>
            En savoir plus
          </Text>

          <Ionicons
            name="chevron-forward"
            size={20}
            color="#FFFFFF"
          />
        </TouchableOpacity>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#050816",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 28,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "800",
    letterSpacing: 2,
    marginBottom: 42,
  },

  sosCircle: {
    width: 210,
    height: 210,
    borderRadius: 105,
    backgroundColor: "#D90000",
    borderWidth: 5,
    borderColor: "#FF5A5A",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#FF0000",
    shadowOpacity: 1,
    shadowRadius: 35,
    elevation: 25,
  },

  sosText: {
    color: "#FFFFFF",
    fontSize: 38,
    fontWeight: "800",
    marginTop: 8,
  },

  message: {
    color: "#C7D1E6",
    fontSize: 17,
    textAlign: "center",
    marginTop: 42,
  },

  name: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "700",
    marginTop: 18,
    textAlign: "center",
  },

  phone: {
    color: "#8FA2C7",
    fontSize: 16,
    marginTop: 8,
  },

  button: {
    marginTop: 48,
    width: "100%",
    height: 58,
    borderRadius: 18,
    backgroundColor: "#176EFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
  },
});