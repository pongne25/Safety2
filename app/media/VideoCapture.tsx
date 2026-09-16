import { CameraView, useCameraPermissions } from "expo-camera";
import { useEffect, useRef, useState } from "react";
import {
  Modal,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from "react-native";

interface Props {
  visible: boolean;
  onClose: () => void;
}

export default function VideoCapture({
  visible,
  onClose,
}: Props) {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);

  const [countdown, setCountdown] = useState(3);
  const [recording, setRecording] = useState(false);

  useEffect(() => {
    if (!visible || !permission) return;

    if (!permission.granted) {
      requestPermission();
      return;
    }

    startCountdown();
  }, [visible, permission]);

  const startCountdown = () => {
    let value = 3;
    setCountdown(value);

    const interval = setInterval(() => {
      value--;

      if (value > 0) {
        setCountdown(value);
      } else {
        clearInterval(interval);
        startRecording();
      }
    }, 1000);
  };

  const startRecording = async () => {
    try {
      if (!cameraRef.current) return;

      setRecording(true);

      console.log("🎥 Enregistrement vidéo commencé");

      const video = await cameraRef.current.recordAsync({
        maxDuration: 10,
      });

      console.log("🎥 Vidéo envoyée :", video?.uri);

      setRecording(false);

      onClose();
    } catch (error) {
      console.log(
        "❌ Erreur enregistrement vidéo :",
        error
      );

      setRecording(false);
    }
  };

  const stopRecording = () => {
    cameraRef.current?.stopRecording();
  };

  if (!permission) return null;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="fullScreen"
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        <CameraView
          ref={cameraRef}
          style={StyleSheet.absoluteFill}
          facing="back"
          mode="video"
        />

        {!recording && (
          <View style={styles.countdownContainer}>
            <Text style={styles.countdown}>
              {countdown}
            </Text>
          </View>
        )}

        {recording && (
          <View style={styles.recordingContainer}>
            <View style={styles.recordingIndicator} />

            <Text style={styles.recordingText}>
              🎥 Enregistrement...
            </Text>

            <TouchableOpacity
              style={styles.stopButton}
              onPress={stopRecording}
            >
              <Text style={styles.stopText}>
                STOP
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
  },

  countdownContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  countdown: {
    fontSize: 100,
    fontWeight: "bold",
    color: "white",
  },

  recordingContainer: {
    position: "absolute",
    top: 60,
    left: 0,
    right: 0,
    alignItems: "center",
  },

  recordingIndicator: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: "red",
    marginBottom: 10,
  },

  recordingText: {
    color: "white",
    fontSize: 20,
    fontWeight: "600",
  },

  stopButton: {
    marginTop: 25,
    backgroundColor: "red",
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 30,
  },

  stopText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});