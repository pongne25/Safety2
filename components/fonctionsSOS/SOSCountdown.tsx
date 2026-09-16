import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Easing,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  useAudioPlayer,
  useAudioPlayerStatus,
} from "expo-audio";


interface SOSCountdownProps {
  visible: boolean;
  onCancel: () => void;
  onFinished: () => void;
  playSound?: boolean;
}

export default function SOSCountdown({
  visible,
  onCancel,
  onFinished,
  playSound = true,
}: SOSCountdownProps) {
  const [count, setCount] = useState(3);
  const [active, setActive] = useState(false);

  const scale = useRef(
    new Animated.Value(1)
  ).current;

  const breathingAnimation =
    useRef<Animated.CompositeAnimation | null>(null);

  /*
   * ==========================================
   * AUDIO
   * ==========================================
   */

  const player = useAudioPlayer(
    require("../../assets/sounds/alarmSound.wav")
    // require('../../assets/sounds/emergency.mp3')
  );

  const playerStatus = useAudioPlayerStatus(player);
  

  /*
   * ==========================================
   * COUNTDOWN
   * ==========================================
   */

  useEffect(() => {
    if (!visible) {

      setCount(3);
      setActive(false);

      scale.stopAnimation();
      scale.setValue(1);

      stopEverything();


      return;
    }

    setCount(3);

    setActive(false);

    let current = 3;

    const timer = setInterval(() => {
      current -= 1;

      if (current <= 0) {
        clearInterval(timer);

        setCount(0);
        setActive(true);

        startBreathing();

        if (playSound) {
          startEmergencySound();
        }

        return;
      }

      setCount(current);
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, [visible]);

  /*
   * ==========================================
   * FIN DU SOS ACTIF
   * ==========================================
   */

 useEffect(() => {
  if (!active) {
    return;
  }

  const timeout = setTimeout(() => {
    // stopEverything();
    onFinished();
  }, 1000); // 10 secondes

  return () => clearTimeout(timeout);
}, [active]);

  /*
   * ==========================================
   * RESPIRATION
   * ==========================================
   */

  function startBreathing() {
    breathingAnimation.current?.stop();

    breathingAnimation.current =
      Animated.loop(
        Animated.sequence([
          Animated.timing(scale, {
            toValue: 1.12,
            duration: 3000,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),

          Animated.timing(scale, {
            toValue: 1,
            duration: 3000,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ])
      );

    breathingAnimation.current.start();
  }

  /*
   * ==========================================
   * SON URGENCE
   * ==========================================
   */

  function startEmergencySound() {
    try {
      player.loop = true;
      player.volume = 5;
      player.play();
    
    console.log("🔊 Son urgence lancé");
  } catch (error) {
    console.log("❌ Erreur son :", error);
  }
  }

  /*
   * ==========================================
   * STOP TOUT
   * ==========================================
   */

  function stopEverything() {
    try {
      breathingAnimation.current?.stop();
      breathingAnimation.current = null;

      scale.stopAnimation();
      scale.setValue(1);

      player.pause();
      player.seekTo(0);
    } catch (error) {
      console.log(
        "Erreur arrêt SOS :",
        error
      );
    }
  }

  /*
   * ==========================================
   * ANNULER
   * ==========================================
   */

  function handleCancel() {
    stopEverything();

    setActive(false);
    setCount(3);

    onCancel();
  }

  /*
   * ==========================================
   * ÉCRAN
   * ==========================================
   */

  if (!visible) {
    return null;
  }

  return (
    <View style={styles.overlay}>

      {/* ======================================
          STATUS
      ======================================= */}

      <Text style={styles.status}>
        {active
          ? "SOS ACTIF"
          : "ALERTE DÉCLENCHÉE"}
      </Text>

      {/* ======================================
          COMPTE À REBOURS
      ======================================= */}

      {!active && (
        <Text style={styles.countdown}>
          {count}
        </Text>
      )}

      {/* ======================================
          HALO ROUGE
      ======================================= */}

      <View style={styles.glow} />

      {/* ======================================
          BOUTON SOS
      ======================================= */}

      <Animated.View
        style={[
          styles.sosCircle,
          {
            transform: [
              {
                scale: active
                  ? scale
                  : 1,
              },
            ],
          },
        ]}
      >

        <Ionicons
          name="warning"
          size={35}
          color="#FFFFFF"
        />

        <Text style={styles.sosText}>
          {active ? "SOS" : count}
        </Text>

        {active && (
          <Text style={styles.activeText}>
            URGENCE
          </Text>
        )}

      </Animated.View>

      {/* ======================================
          INFO
      ======================================= */}

      {active && (
        <View style={styles.activeInfo}>

          <Ionicons
            name="radio-outline"
            size={20}
            color="#FF4B4B"
          />

          <Text style={styles.activeInfoText}>
            Alerte en cours...
          </Text>

        </View>
      )}

      {/* ======================================
          ANNULER
      ======================================= */}

      <TouchableOpacity
        activeOpacity={0.85}
        style={styles.cancelButton}
        onPress={handleCancel}
      >

        <Ionicons
          name="close-circle-outline"
          size={22}
          color="#FFFFFF"
        />

        <Text style={styles.cancelText}>
          Annuler l'alerte
        </Text>

      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",

    top: 0,
    left: 0,
    right: 0,
    bottom: 0,

    zIndex: 999,

    backgroundColor:
      "rgba(3, 6, 18, 0.97)",

    alignItems: "center",
    justifyContent: "center",

    paddingHorizontal: 25,
  },

  status: {
    color: "#FFFFFF",

    fontSize: 23,

    fontWeight: "800",

    letterSpacing: 1,

    marginBottom: 30,
  },

  countdown: {
    position: "absolute",

    top: "22%",

    color: "#FFFFFF",

    fontSize: 72,

    fontWeight: "800",
  },

  /*
   * Halo rouge derrière le bouton
   */

  glow: {
    position: "absolute",

    width: 245,
    height: 245,

    borderRadius: 123,

    backgroundColor:
      "rgba(255, 20, 20, 0.20)",

    shadowColor: "#FF0000",

    shadowOpacity: 1,

    shadowRadius: 45,

    shadowOffset: {
      width: 0,
      height: 0,
    },

    elevation: 30,
  },

  /*
   * Bouton SOS
   */

  sosCircle: {
    width: 190,
    height: 190,

    borderRadius: 95,

    backgroundColor: "#D90000",

    borderWidth: 4,

    borderColor: "#FF5B5B",

    alignItems: "center",

    justifyContent: "center",

    shadowColor: "#FF0000",

    shadowOpacity: 0.9,

    shadowRadius: 30,

    shadowOffset: {
      width: 0,
      height: 0,
    },

    elevation: 25,
  },

  sosText: {
    color: "#FFFFFF",

    fontSize: 42,

    fontWeight: "800",

    marginTop: 5,
  },

  activeText: {
    color: "#FFFFFF",

    fontSize: 11,

    fontWeight: "700",

    letterSpacing: 2,

    marginTop: 1,
  },

  activeInfo: {
    flexDirection: "row",

    alignItems: "center",

    marginTop: 28,

    gap: 8,
  },

  activeInfoText: {
    color: "#FF6969",

    fontSize: 15,

    fontWeight: "600",
  },

  cancelButton: {
    position: "absolute",

    bottom: 2,

    left: 25,
    right: 25,

    height: 50,

    borderRadius: 15,

    backgroundColor:
      "rgba(255,255,255,0.10)",

    borderWidth: 1,

    borderColor:
      "rgba(255,255,255,0.15)",

    flexDirection: "row",

    alignItems: "center",

    justifyContent: "center",

    gap: 9,
  },

  cancelText: {
    color: "#FFFFFF",

    fontSize: 16,

    fontWeight: "700",
  },
});