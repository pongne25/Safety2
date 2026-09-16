import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from "react-native";
import { auth } from "@/firebase/config";
import { Stack, router, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { doc, getDoc } from "firebase/firestore";
import { createAudioPlayer } from "expo-audio";
import { db } from "@/firebase/config";
import ScreenContainer from "@/components/ScreenContainer";
import { obtenirOuCreerConversation } from "@/services/messagerie/obtenirOuCreerConversation";

interface AlerteDetails {
  senderId: string;
  senderName: string;
  senderPhone: string;
  createdAt: any;
  location?: {
    latitude: number;
    longitude: number;
    address?: string;
  };
  imageUrls?: string[];
  audioUrl?: string | null;
}

export default function AlerteDetailsScreen() {
  const { alertId } = useLocalSearchParams();
  const [alerte, setAlerte] = useState<AlerteDetails | null>(null);

  useEffect(() => {
    chargerAlerte();
  }, []);

  async function chargerAlerte() {
    if (!alertId) return;

    const snap = await getDoc(doc(db, "alerts", String(alertId)));

    if (!snap.exists()) return;

    setAlerte(snap.data() as AlerteDetails);
  }

  const jouerAudio = () => {
    if (!alerte?.audioUrl) return;

    const player = createAudioPlayer({
      uri: alerte.audioUrl,
    });

    player.play();
  };

  const date =
    alerte?.createdAt?.toDate?.() ?? new Date();

const ouvrirConversation = async () => {
  try {
    if (!alerte?.senderId) {
      console.log(
        "senderId manquant dans l'alerte"
      );
      return;
    }

    const utilisateurActuel =
      auth.currentUser;

    if (!utilisateurActuel) {
      console.log(
        "Utilisateur non connecté"
      );
      return;
    }

    const chatId =
      await obtenirOuCreerConversation(
        utilisateurActuel.uid,
        alerte.senderId,
        alerte.senderName
      );

    router.push({
      pathname: "/messagerie/Conversation",
      params: {
        chatId,
        contactUid: alerte.senderId,
        contactName: alerte.senderName,
        contactPhone: alerte.senderPhone,
      },
    });

  } catch (error) {
    console.error(
      "Erreur lors de l'ouverture de la conversation :",
      error
    );
  }
};

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />

      <ScreenContainer>
        <ScrollView
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}
        >
          {/* HEADER */}

          <View style={styles.header}>
            <TouchableOpacity
              onPress={() => router.back()}
            >
              <Ionicons
                name="arrow-back"
                size={24}
                color="#FFF"
              />
            </TouchableOpacity>

            <Text style={styles.headerTitle}>
              Détails de l'alerte
            </Text>

            <View style={{ width: 24 }} />
          </View>

          {/* EXPÉDITEUR */}

          <View style={styles.profile}>
            <View style={styles.avatar}>
              <Ionicons
                name="person"
                size={34}
                color="#FFF"
              />
            </View>

            <Text style={styles.name}>
              {alerte?.senderName}
            </Text>

            <Text style={styles.phone}>
              {alerte?.senderPhone}
            </Text>
          </View>

          {/* DATE */}

          <View style={styles.card}>
            <View style={styles.row}>
              <Ionicons
                name="calendar"
                size={20}
                color="#55AFFF"
              />
              <Text style={styles.cardText}>
                {date.toLocaleDateString("fr-FR")}
              </Text>
            </View>

            <View style={styles.row}>
              <Ionicons
                name="time"
                size={20}
                color="#55AFFF"
              />
              <Text style={styles.cardText}>
                {date.toLocaleTimeString("fr-FR", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </Text>
            </View>
          </View>

          {/* LOCALISATION */}

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>
              Localisation
            </Text>

            <Text style={styles.cardText}>
              {alerte?.location?.address ||
                "Adresse indisponible"}
            </Text>

            <Text style={styles.coord}>
              {alerte?.location?.latitude},{" "}
              {alerte?.location?.longitude}
            </Text>
          </View>

          {/* IMAGES */}

          {alerte?.imageUrls &&
            alerte.imageUrls.length > 0 && (
              <View style={styles.card}>
                <Text style={styles.sectionTitle}>
                  Images
                </Text>

                <ScrollView horizontal>
                  {alerte.imageUrls.map((uri, index) => (
                    <Image
                      key={index}
                      source={{ uri }}
                      style={styles.image}
                    />
                  ))}
                </ScrollView>
              </View>
            )}

          {/* AUDIO */}

          {alerte?.audioUrl && (
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>
                Audio
              </Text>

              <TouchableOpacity
                style={styles.audioButton}
                onPress={jouerAudio}
              >
                <Ionicons
                  name="play"
                  size={20}
                  color="#FFF"
                />

                <Text style={styles.audioText}>
                  Écouter l'enregistrement
                </Text>
              </TouchableOpacity>
            </View>
          )}

          {/* ACTIONS */}

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() =>
              router.push({
                pathname: "/alerte/tracking",
                params: {
                  alertId: String(alertId),
                },
              })
            }
          >
            <Ionicons
              name="location"
              size={22}
              color="#FFF"
            />

            <Text style={styles.primaryText}>
              Suivi de la personne
            </Text>
          </TouchableOpacity>

       <TouchableOpacity
        style={styles.secondaryButton}
        onPress={ouvrirConversation}
        >
        <Ionicons
            name="chatbubble"
            size={22}
            color="#FFF"
        />

        <Text style={styles.secondaryText}>
            Envoyer un message
        </Text>
        </TouchableOpacity>
            <TouchableOpacity 
  style={styles.secondaryButton}
  onPress={ouvrirConversation}
>
  <Ionicons
    name="chatbubble"
    size={22}
    color="#FFF"
  />

  <Text style={styles.secondaryText}>
    Envoyer un message
  </Text>
</TouchableOpacity>

        </ScrollView>
      </ScreenContainer>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 45,
    paddingBottom: 50,
    paddingHorizontal: 20,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  headerTitle: {
    color: "#FFF",
    fontSize: 20,
    fontWeight: "700",
  },

  profile: {
    alignItems: "center",
    marginTop: 30,
    marginBottom: 25,
  },

  avatar: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: "#D90000",
    justifyContent: "center",
    alignItems: "center",
  },

  name: {
    color: "#FFF",
    fontSize: 24,
    fontWeight: "700",
    marginTop: 14,
  },

  phone: {
    color: "#8FA2C7",
    marginTop: 6,
  },

  card: {
    backgroundColor: "#101A36",
    borderRadius: 18,
    padding: 18,
    marginBottom: 18,
  },

  sectionTitle: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 12,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 10,
  },

  cardText: {
    color: "#D8E2F2",
    fontSize: 15,
  },

  coord: {
    color: "#6EA8FF",
    marginTop: 8,
  },

  image: {
    width: 160,
    height: 200,
    borderRadius: 14,
    marginRight: 10,
  },

  audioButton: {
    backgroundColor: "#176EFF",
    borderRadius: 14,
    paddingVertical: 14,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },

  audioText: {
    color: "#FFF",
    fontWeight: "700",
  },

  primaryButton: {
    backgroundColor: "#D90000",
    height: 56,
    borderRadius: 18,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    marginTop: 10,
  },

  primaryText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "700",
  },

  secondaryButton: {
    backgroundColor: "#176EFF",
    height: 56,
    borderRadius: 18,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    marginTop: 14,
  },

  secondaryText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "700",
  },
});