import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import ScreenContainer from "@/components/ScreenContainer";
import { Stack } from "expo-router";
import { router } from "expo-router";

type Filtre = "actualites" | "meteo" | "publicite";

interface InformationItem {
  id: string;
  type: Filtre;
  titre: string;
  description: string;
  heure: string;
  icon: keyof typeof Ionicons.glyphMap;
}

const DONNEES: InformationItem[] = [
  {
    id: "1",
    type: "actualites",
    titre: "Circulation ralentie à Port-au-Prince",
    description:
      "Des embouteillages sont signalés sur plusieurs axes principaux.",
    heure: "10 min",
    icon: "newspaper",
  },
  {
    id: "2",
    type: "actualites",
    titre: "Nouvelle campagne de sécurité",
    description:
      "Les autorités rappellent les consignes en cas d'urgence.",
    heure: "1 h",
    icon: "shield-checkmark",
  },
  {
    id: "3",
    type: "meteo",
    titre: "Pluie prévue aujourd'hui",
    description:
      "Risque d'orages entre 15h et 19h.",
    heure: "Aujourd'hui",
    icon: "rainy",
  },
  {
    id: "4",
    type: "meteo",
    titre: "Température",
    description:
      "31°C • Vent faible • Humidité élevée.",
    heure: "Maintenant",
    icon: "partly-sunny",
  },
  {
    id: "5",
    type: "publicite",
    titre: "Promotion pharmacie",
    description:
      "Réduction sur les trousses de premiers secours.",
    heure: "Sponsorisé",
    icon: "medical",
  },
  {
    id: "6",
    type: "publicite",
    titre: "Service de dépannage",
    description:
      "Assistance rapide disponible 24h/24.",
    heure: "Sponsorisé",
    icon: "construct",
  },
];

export default function InformationsScreen() {
  const [filtre, setFiltre] =
    useState<Filtre>("actualites");

  const donnees = useMemo(() => {
    return DONNEES.filter(
      (item) => item.type === filtre
    );
  }, [filtre]);

  const renderItem = ({
    item,
  }: {
    item: InformationItem;
  }) => (
    <TouchableOpacity
      activeOpacity={0.9}
      style={styles.card}
    >
      <View style={styles.iconContainer}>
        <Ionicons
          name={item.icon}
          size={24}
          color="#55AFFF"
        />
      </View>

      <View style={styles.content}>
        <Text style={styles.titre}>
          {item.titre}
        </Text>

        <Text
          style={styles.description}
          numberOfLines={2}
        >
          {item.description}
        </Text>

        <Text style={styles.heure}>
          {item.heure}
        </Text>
      </View>

      <Ionicons
        name="chevron-forward"
        size={20}
        color="#4B628F"
      />
    </TouchableOpacity>
  );

  return (
    <ScreenContainer>
        <>
      <Stack.Screen
        options={{
          headerShown: false,
        }}
      />
    </>
      <View style={styles.container}>
        <View style={styles.headerRow}>
        <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
        >
            <Ionicons name="arrow-back" size={22} color="#FFF" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Informations</Text>
        </View>

        <Text style={styles.headerSubtitle}>
        Restez informé en temps réel
        </Text>

        {/* Filtres */}

        <View style={styles.filtres}>
          <FiltreButton
            label="Actualités"
            actif={
              filtre === "actualites"
            }
            onPress={() =>
              setFiltre("actualites")
            }
          />

          <FiltreButton
            label="Météo"
            actif={filtre === "meteo"}
            onPress={() =>
              setFiltre("meteo")
            }
          />

          <FiltreButton
            label="Publicité"
            actif={
              filtre === "publicite"
            }
            onPress={() =>
              setFiltre("publicite")
            }
          />
        </View>

        <FlatList
          data={donnees}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingBottom: 30,
          }}
        />
      </View>
    </ScreenContainer>
  );
}

function FiltreButton({
  label,
  actif,
  onPress,
}: {
  label: string;
  actif: boolean;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      style={[
        styles.filtreButton,
        actif &&
          styles.filtreButtonActif,
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text
        style={[
          styles.filtreText,
          actif &&
            styles.filtreTextActif,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    marginBottom: 22,
  },

  headerRow: {
  flexDirection: "row",
  alignItems: "center",
  gap: 10,
},

backButton: {
  width: 42,
  height: 42,
  borderRadius: 12,
  justifyContent: "center",
  alignItems: "center",
},

  headerTitle: {
    color: "#FFF",
    fontSize: 30,
    fontWeight: "700",
  },

  headerSubtitle: {
    color: "#8FA2C7",
    fontSize: 15,
    marginBottom: 25,
    marginLeft: 10,


  },

  filtres: {
    flexDirection: "row",
    marginBottom: 22,
    gap: 10,
  },

  filtreButton: {
    flex: 1,
    height: 42,
    borderRadius: 14,
    backgroundColor: "#101A36",
    justifyContent: "center",
    alignItems: "center",
  },

  filtreButtonActif: {
    backgroundColor: "#176EFF",
  },

  filtreText: {
    color: "#8FA2C7",
    fontWeight: "600",
    fontSize: 13,
  },

  filtreTextActif: {
    color: "#FFF",
  },

  card: {
    backgroundColor: "#101A36",
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
  },

  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#16284E",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  content: {
    flex: 1,
  },

  titre: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "700",
  },

  description: {
    color: "#B8C7E3",
    fontSize: 14,
    marginTop: 5,
    lineHeight: 20,
  },

  heure: {
    color: "#6EA8FF",
    fontSize: 12,
    marginTop: 10,
  },
});