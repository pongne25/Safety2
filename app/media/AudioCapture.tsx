import {
  RecordingPresets,
  requestRecordingPermissionsAsync,
  setAudioModeAsync,
  useAudioRecorder,
  useAudioRecorderState,
} from "expo-audio";
import { useEffect, useState } from "react";
import {
  Modal,
  StyleSheet,
  Text,
  View,
} from "react-native";

interface Props {
  visible: boolean;
  onClose: () => void;
  onCapture: (uri: string) => void;
}

export default function AudioCapture({
  visible,
  onClose,
  onCapture,
}: Props) {
  const [countdown, setCountdown] = useState(3);
  const [recording, setRecording] = useState(false);

  const recorder = useAudioRecorder(
    RecordingPresets.HIGH_QUALITY
  );

  const recorderState = useAudioRecorderState(recorder);

  useEffect(() => {
    if (!visible) return;

    startProcess();

    return () => {
      setRecording(false);
    };
  }, [visible]);

  const startProcess = async () => {
    try {
      // Demande permission micro
      const permission =
        await requestRecordingPermissionsAsync();

      if (!permission.granted) {
        console.log("❌ Permission microphone refusée");
        onClose();
        return;
      }

      // Configure audio
      await setAudioModeAsync({
        allowsRecording: true,
        playsInSilentMode: true,
      });

      // Countdown
      let value = 3;
      setCountdown(value);

      const countdownInterval = setInterval(async () => {
        value--;

        if (value > 0) {
          setCountdown(value);
        } else {
          clearInterval(countdownInterval);

          // Commence l'enregistrement
          await startRecording();
        }
      }, 1000);
    } catch (error) {
      console.log("❌ Erreur audio :", error);
    }
  };

  const startRecording = async () => {
    try {
      setRecording(true);

      await recorder.prepareToRecordAsync();
      recorder.record();

      console.log("🎙️ Enregistrement commencé");

      // 10 secondes
      setTimeout(async () => {
        await stopRecording();
      }, 10000);
    } catch (error) {
      console.log(
        "❌ Erreur lors de l'enregistrement :",
        error
      );
    }
  };

  const stopRecording = async () => {
    try {
      await recorder.stop();

      setRecording(false);

      if (recorder.uri) {
      onCapture(recorder.uri);
      }
      onClose();

    } catch (error) {
      console.log(
        "❌ Erreur arrêt enregistrement :",
        error
      );
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="fullScreen"
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        {!recording ? (
          <View style={styles.center}>
            <Text style={styles.countdown}>
              {countdown}
            </Text>
          </View>
        ) : (
          <View style={styles.center}>
            <Text style={styles.microphone}>
              🎙️
            </Text>

            <Text style={styles.recording}>
              Enregistrement...
            </Text>

            <Text style={styles.duration}>
              {Math.floor(
                (recorderState.durationMillis ?? 0) / 1000
              )}{" "}
              s
            </Text>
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

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  countdown: {
    fontSize: 100,
    fontWeight: "bold",
    color: "white",
  },

  microphone: {
    fontSize: 80,
    marginBottom: 20,
  },

  recording: {
    color: "white",
    fontSize: 24,
    fontWeight: "600",
  },

  duration: {
    color: "white",
    fontSize: 20,
    marginTop: 15,
  },
});