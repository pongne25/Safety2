import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";


interface Props {
  contactName: string;
  onStopTracking: () => void;
}

export default function SOSTrackingActive({
  contactName,
  onStopTracking,
}: Props) {

const TRACKING_DURATION = 1 * 60; // 30 minutes = 1800 secondes

const [remainingSeconds, setRemainingSeconds] =
  useState(TRACKING_DURATION);

  useEffect(() => {
  if (remainingSeconds <= 0) {
    onStopTracking();
    return;
  }

  const timer = setInterval(() => {
    setRemainingSeconds((prev) => {
      if (prev <= 1) {
        return 0;
      }

      return prev - 1;
    });
  }, 1000);

  return () => clearInterval(timer);
}, [remainingSeconds]);

const minutes = Math.floor(remainingSeconds / 60);

const seconds = remainingSeconds % 60;

const formattedTime =
  `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;




  return (
    <View style={styles.container}>

      <View style={styles.iconContainer}>
        <Ionicons
          name="location"
          size={28}
          color="#FFFFFF"
        />
      </View>

      <View style={styles.info}>

        <Text style={styles.title}>
          Tracking activé
        </Text>

        <Text style={styles.description}>
          Votre position est partagée avec{" "}
          <Text style={styles.contact}>
            {contactName}
          </Text>
        </Text>

        <Text style={styles.duration}>
           Tracking activé
      </Text>

<Text style={styles.duration}>
  {formattedTime}
</Text>

      </View>

      <TouchableOpacity
        style={styles.stopButton}
        activeOpacity={0.8}
        onPress={onStopTracking}
      >
        <Ionicons
          name="stop"
          size={18}
          color="#FFFFFF"
        />

        <Text style={styles.stopText}>
          Arrêter
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    position: "absolute",

    left: 1,
    right: 1,
    bottom: -10,

    height:73,

    padding: 17,

    borderRadius: 20,

    backgroundColor: "#101A35",

    borderWidth: 1,

    borderColor:
      "rgba(45, 138, 255, 0.30)",

    flexDirection: "row",

    alignItems: "center",

    shadowColor: "#000",

    shadowOpacity: 0.35,

    shadowRadius: 20,

    shadowOffset: {
      width: 0,
      height: 8,
    },

    elevation: 10,
  },

  iconContainer: {
    width: 50,
    height: 50,

    borderRadius: 25,

    backgroundColor: "#176EFF",

    alignItems: "center",
    justifyContent: "center",

    marginRight: 12,
  },

  info: {
    flex: 1,
  },

  title: {
    color: "#FFFFFF",

    fontSize: 16,

    fontWeight: "700",
  },

  description: {
    color: "#9BA8C7",

    fontSize: 12,

    lineHeight: 17,

    marginTop: 3,
  },

  contact: {
    color: "#55AFFF",

    fontWeight: "700",
  },

  duration: {
    color: "#687897",

    fontSize: 11,

    marginTop: 3,
  },

  stopButton: {
    paddingHorizontal: 11,

    height: 38,

    borderRadius: 11,

    backgroundColor: "#D51F2F",

    flexDirection: "row",

    alignItems: "center",

    justifyContent: "center",

    gap: 5,
  },

  stopText: {
    color: "#FFFFFF",

    fontSize: 12,

    fontWeight: "700",
  },

});