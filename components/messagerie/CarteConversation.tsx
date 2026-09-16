import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

interface Props {
  nom: string;
  phone?: string;
  dernierMessage: string;
  heure: string;
  nonLus?: number;
  onPress: () => void;
  onDelete: () => void;
}

export default function CarteConversation({
  nom,
  phone,
  dernierMessage,
  heure,
  nonLus = 0,
  onPress,
  onDelete,
}: Props) {
  const initials = nom
    ?.trim()
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
    

  const formattedPhone = phone
    ? phone.replace(/(\d{2})(?=\d)/g, "$1 ")
    : "";

    
  return (
    <TouchableOpacity activeOpacity={0.9} onPress={onPress}>
      <LinearGradient
        colors={["#1A2D57", "#121F40", "#0F1831"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        <View style={styles.leftSection}>
          <View style={styles.avatar}>
            <Text style={styles.initials}>{initials}</Text>
          </View>

          <View style={styles.info}>
            <Text style={styles.name} numberOfLines={1}>
              {nom}
            </Text>

            <Text style={styles.phone} numberOfLines={1}>
              {formattedPhone ? `+509 ${formattedPhone}` : ""}
            </Text>

            <Text style={styles.lastMessage} numberOfLines={1}>
              {dernierMessage || "Commencez la conversation"}
            </Text>
          </View>
        </View>

        <View style={styles.rightSection}>
          <Text style={styles.time}>{heure}</Text>

          {nonLus > 0 && (
            <View style={styles.badge}>
               
              <Text style={styles.badgeText}>
                {nonLus > 99 ? "99+" : nonLus}
              </Text>
            </View>
          )}
        </View>
<TouchableOpacity
  onPress={onDelete}
  style={styles.deleteButton}
>
  <Ionicons
    name="trash-outline"
    size={20}
    color="#FF6B6B"
  />
</TouchableOpacity>

      </LinearGradient>
    </TouchableOpacity>

    

  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
    shadowColor: "#000",
    shadowOpacity: 0.35,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },

  leftSection: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#324E86",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.08)",
  },

  initials: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "600",
  },

  info: {
    flex: 1,
  },

  name: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },

  phone: {
    color: "#B6C4E3",
    fontSize: 12,
    marginTop: 2,
  },

  lastMessage: {
    color: "#8FA0C4",
    fontSize: 13,
    marginTop: 8,
  },

  rightSection: {
    alignItems: "flex-end",
    justifyContent: "space-between",
    height: 56,
    marginLeft: 10,
  },

  time: {
    color: "#B6C4E3",
    fontSize: 12,
  },

  badge: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 6,
  },

  badgeText: {
    color: "#2563EB",
    fontSize: 15,
    fontWeight: "900",
  },
  
    deleteButton: {
  marginTop: 8,
  padding: 4,
},
});