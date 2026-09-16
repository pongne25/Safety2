import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { Stack, router, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import MapView, { Marker, Region } from "react-native-maps";
import { doc, getDoc } from "firebase/firestore";

import { db } from "@/firebase/config";

interface Alerte {
  senderId: string;
  senderName: string;
  senderPhone: string;

  location?: {
    latitude: number;
    longitude: number;
    address?: string;
  };
}

export default function TrackingScreen() {
  const { alertId } = useLocalSearchParams();

  const [alerte, setAlerte] = useState<Alerte | null>(null);
  const [chargement, setChargement] = useState(true);

  useEffect(() => {
    chargerAlerte();
  }, [alertId]);

  async function chargerAlerte() {
    try {
      if (!alertId) return;

      const reference = doc(
        db,
        "alerts",
        String(alertId)
      );

      const resultat = await getDoc(reference);

      if (!resultat.exists()) {
        setAlerte(null);
        return;
      }

      setAlerte(resultat.data() as Alerte);
    } catch (error) {
      console.error(
        "Erreur lors du chargement de l'alerte :",
        error
      );
    } finally {
      setChargement(false);
    }
  }

  if (chargement) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator
          size="large"
          color="#176EFF"
        />

        <Text style={styles.loadingText}>
          Chargement de la position...
        </Text>
      </View>
    );
  }

  if (!alerte) {
    return (
      <View style={styles.loading}>
        <Ionicons
          name="alert-circle"
          size={55}
          color="#D90000"
        />

        <Text style={styles.errorText}>
          Impossible de récupérer cette alerte.
        </Text>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backText}>
            Retour
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  const location = alerte.location;

  if (!location) {
    return (
      <View style={styles.loading}>
        <Ionicons
          name="location-outline"
          size={55}
          color="#D90000"
        />

        <Text style={styles.errorText}>
          La position de la personne
          est indisponible.
        </Text>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backText}>
            Retour
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  const region: Region = {
    latitude: location.latitude,
    longitude: location.longitude,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  };

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: false,
        }}
      />

      <View style={styles.container}>

        {/* CARTE */}

        <MapView
          style={styles.map}
          initialRegion={region}
          showsUserLocation={false}
          showsMyLocationButton={false}
        >
          <Marker
            coordinate={{
              latitude: location.latitude,
              longitude: location.longitude,
            }}
            title={alerte.senderName}
            description="Position de la personne"
          >
            <View style={styles.marker}>
              <Ionicons
                name="person"
                size={25}
                color="#FFF"
              />
            </View>
          </Marker>
        </MapView>

        {/* HEADER */}

        <View style={styles.header}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => router.back()}
          >
            <Ionicons
              name="arrow-back"
              size={24}
              color="#FFF"
            />
          </TouchableOpacity>

          <View>
            <Text style={styles.headerTitle}>
              Suivi de la personne
            </Text>

            <Text style={styles.headerSubtitle}>
              Position actuelle
            </Text>
          </View>

          <View style={{ width: 44 }} />
        </View>

        {/* INFORMATIONS */}

        <View style={styles.infoCard}>

          <View style={styles.personRow}>
            <View style={styles.avatar}>
              <Ionicons
                name="person"
                size={25}
                color="#FFF"
              />
            </View>

            <View style={styles.personInfo}>
              <Text style={styles.name}>
                {alerte.senderName}
              </Text>

              <Text style={styles.phone}>
                {alerte.senderPhone}
              </Text>
            </View>
          </View>

          <View style={styles.separator} />

          <View style={styles.locationRow}>
            <Ionicons
              name="location"
              size={22}
              color="#55AFFF"
            />

            <View style={{ flex: 1 }}>
              <Text style={styles.locationTitle}>
                Localisation
              </Text>

              <Text style={styles.address}>
                {location.address ||
                  "Adresse indisponible"}
              </Text>

              <Text style={styles.coordinates}>
                {location.latitude.toFixed(6)},{" "}
                {location.longitude.toFixed(6)}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#050816",
  },

  map: {
    flex: 1,
  },

  header: {
    position: "absolute",
    top: 45,
    left: 16,
    right: 16,

    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",

    backgroundColor: "rgba(5,8,22,0.92)",

    borderRadius: 18,
    padding: 12,
  },

  headerButton: {
    width: 44,
    height: 44,
    borderRadius: 14,

    justifyContent: "center",
    alignItems: "center",

    backgroundColor: "#101A36",
  },

  headerTitle: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
  },

  headerSubtitle: {
    color: "#8FA2C7",
    fontSize: 12,
    textAlign: "center",
    marginTop: 2,
  },

  infoCard: {
    position: "absolute",

    left: 16,
    right: 16,
    bottom: 25,

    backgroundColor: "#101A36",

    borderRadius: 22,

    padding: 18,
  },

  personRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,

    backgroundColor: "#D90000",

    justifyContent: "center",
    alignItems: "center",
  },

  personInfo: {
    marginLeft: 13,
  },

  name: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "700",
  },

  phone: {
    color: "#8FA2C7",
    marginTop: 4,
  },

  separator: {
    height: 1,
    backgroundColor: "#263454",
    marginVertical: 16,
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },

  locationTitle: {
    color: "#FFF",
    fontSize: 14,
    fontWeight: "700",
  },

  address: {
    color: "#D8E2F2",
    marginTop: 4,
    fontSize: 14,
  },

  coordinates: {
    color: "#6EA8FF",
    marginTop: 5,
    fontSize: 12,
  },

  marker: {
    width: 50,
    height: 50,
    borderRadius: 25,

    backgroundColor: "#D90000",

    justifyContent: "center",
    alignItems: "center",

    borderWidth: 4,
    borderColor: "#FFF",
  },

  loading: {
    flex: 1,
    backgroundColor: "#050816",

    justifyContent: "center",
    alignItems: "center",

    padding: 30,
  },

  loadingText: {
    color: "#FFF",
    marginTop: 15,
    fontSize: 16,
  },

  errorText: {
    color: "#FFF",
    textAlign: "center",
    fontSize: 16,
    marginTop: 15,
  },

  backButton: {
    backgroundColor: "#176EFF",
    paddingHorizontal: 30,
    paddingVertical: 14,
    borderRadius: 14,
    marginTop: 20,
  },

  backText: {
    color: "#FFF",
    fontWeight: "700",
  },
});