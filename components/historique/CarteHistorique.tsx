import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface Props {
  icon: keyof typeof Ionicons.glyphMap;
  iconColor: string;
  iconBackground: string;

  title: string;
  date: string;
  description: string;

  status: "pending" | "viewed" | "closed";
  direction: "sent" | "received";

  onPress?: () => void;
}

export default function CarteHistorique({
  icon,
  iconColor,
  iconBackground,
  title,
  date,
  description,
  status,
  direction,
  onPress,
}: Props) {

  const statusColor =
    status === "pending"
      ? "#FF6B6B"
      : status === "viewed"
      ? "#55AFFF"
      : "#6FD08C";

  const statusLabel =
    status === "pending"
      ? "En cours"
      : status === "viewed"
      ? "Consultée"
      : "Terminée";

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      style={styles.card}
      onPress={onPress}
    >

      <View
        style={[
          styles.iconContainer,
          { backgroundColor: iconBackground },
        ]}
      >
        <Ionicons
          name={icon}
          size={22}
          color={iconColor}
        />
      </View>

      <View style={styles.content}>

        <View style={styles.header}>

          <Text
            style={styles.title}
            numberOfLines={1}
          >
            {title}
          </Text>

          <View
            style={[
              styles.badge,
              {
                backgroundColor:
                  statusColor + "25",
              },
            ]}
          >
            <Text
              style={[
                styles.badgeText,
                {
                  color: statusColor,
                },
              ]}
            >
              {statusLabel}
            </Text>
          </View>

        </View>

        <Text style={styles.date}>
          {date}
        </Text>

        <Text style={styles.description}>
          {description}
        </Text>

        <View style={styles.directionRow}>
          <Ionicons
            name={
              direction === "sent"
                ? "arrow-up"
                : "arrow-down"
            }
            size={13}
            color={
              direction === "sent"
                ? "#FF6B6B"
                : "#55AFFF"
            }
          />

          <Text
            style={[
              styles.directionText,
              {
                color:
                  direction === "sent"
                    ? "#FF6B6B"
                    : "#55AFFF",
              },
            ]}
          >
            {direction === "sent"
              ? "Alerte envoyée"
              : "Alerte reçue"}
          </Text>

        </View>

      </View>

      <Ionicons
        name="chevron-forward"
        size={20}
        color="#8E9BB8"
      />

    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 115,
    backgroundColor: "#10203F",
    borderRadius: 18,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 15,
    marginBottom: 8,
    borderWidth: 0.2,
    borderColor: "#22345B",
  },

  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
  },

  content: {
    flex: 1,
    marginLeft: 14,
    marginRight: 10,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    flex: 1,
    color: "#FFF",
    fontSize: 16,
    fontWeight: "700",
    marginRight: 8,
  },

  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },

  badgeText: {
    fontSize: 11,
    fontWeight: "700",
  },

  date: {
    color: "#93A2C8",
    fontSize: 12,
    marginTop: 7,
  },

  description: {
    color: "#C7D1E6",
    fontSize: 13,
    marginTop: 10,
  },

  directionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 10,
  },

  directionText: {
    fontSize: 12,
    fontWeight: "700",
  },
});