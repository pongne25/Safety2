import { CameraView, useCameraPermissions } from "expo-camera";
import { useEffect, useRef, useState } from "react";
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

export default function CameraCapture({
  visible,
  onClose,
  onCapture,
}: Props) {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    if (!visible || !permission) return;

    if (!permission.granted) {
      requestPermission();
      return;
    }

    let value = 3;
    setCountdown(value);

    const interval = setInterval(() => {
      value--;

      if (value > 0) {
        setCountdown(value);
      } else {
        clearInterval(interval);
        takePhoto();
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [visible, permission]);

  const takePhoto = async () => {
    try {
      const photo = await cameraRef.current?.takePictureAsync({
        quality: 0.8,
      });

      if (photo?.uri) {
        onCapture(photo.uri);
      }
        onClose();


    } catch (error) {
      console.log("Erreur caméra :", error);
    }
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
        {permission.granted ? (
          <CameraView
            ref={cameraRef}
            style={StyleSheet.absoluteFill}
            facing="back"
          />
        ) : (
          <View style={styles.permission}>
            <Text style={styles.permissionText}>
              Permission caméra requise.
            </Text>
          </View>
        )}

        {permission.granted && (
          <View style={styles.overlay}>
            <Text style={styles.count}>{countdown}</Text>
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

  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  count: {
    fontSize: 90,
    color: "white",
    fontWeight: "bold",
  },

  permission: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  permissionText: {
    color: "white",
    fontSize: 18,
  },
});