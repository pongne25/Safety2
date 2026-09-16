
import React from "react";
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface appareilModalProps {
  visible: boolean;
  onClose: () => void;
}

export default function AppareilModal({
  visible,
  onClose,
}: appareilModalProps) {
  const choisirObjet = (objet: string) => {
    onClose();

    Alert.alert(
      "Version future",
      `La connexion avec ${objet} sera bientôt disponible dans SAFETY.`,
      [{ text: "OK" }]
    );
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modal}>
          {/* En-tête */}
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>Objets connectés</Text>
              <Text style={styles.subtitle}>
                Choisissez votre objet
              </Text>
            </View>

            <TouchableOpacity
              style={styles.closeButton}
              onPress={onClose}
            >
              <Ionicons name="close" size={22} color="#FFF" />
            </TouchableOpacity>
          </View>

          {/* Smartwatch */}
          <TouchableOpacity
            style={styles.option}
            onPress={() => choisirObjet("la Smartwatch")}
            activeOpacity={0.8}
          >
            <View style={styles.iconContainer}>
              <Ionicons
                name="watch-outline"
                size={26}
                color="#FFF"
              />
            </View>

            <View style={styles.optionText}>
              <Text style={styles.optionTitle}>Smartwatch</Text>
              <Text style={styles.optionDescription}>
                Montre connectée pour les alertes
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={20}
              color="#7180A8"
            />
          </TouchableOpacity>

          {/* Earbuds */}
          <TouchableOpacity
            style={styles.option}
            onPress={() => choisirObjet("les Earbuds")}
            activeOpacity={0.8}
          >
            <View style={styles.iconContainer}>
              <Ionicons
                name="headset-outline"
                size={26}
                color="#FFF"
              />
            </View>

            <View style={styles.optionText}>
              <Text style={styles.optionTitle}>Earbuds</Text>
              <Text style={styles.optionDescription}>
                Écouteurs connectés pour les alertes
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={20}
              color="#7180A8"
            />
          </TouchableOpacity>

          {/* Smart Ring */}
          <TouchableOpacity
            style={styles.option}
            onPress={() => choisirObjet("le Smart Ring")}
            activeOpacity={0.8}
          >
            <View style={styles.iconContainer}>
              <Ionicons
                name="ellipse-outline"
                size={26}
                color="#FFF"
              />
            </View>

            <View style={styles.optionText}>
              <Text style={styles.optionTitle}>Smart Ring</Text>
              <Text style={styles.optionDescription}>
                Bague connectée pour les alertes
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={20}
              color="#7180A8"
            />
          </TouchableOpacity>

          {/* Bouton fermer */}
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={onClose}
          >
            <Text style={styles.cancelText}>Fermer</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.75)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },

  modal: {
    width: "100%",
    maxWidth: 430,
    backgroundColor: "#08152E",
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: "#1B2A4D",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  title: {
    color: "#FFF",
    fontSize: 21,
    fontWeight: "700",
  },

  subtitle: {
    color: "#8290B5",
    fontSize: 13,
    marginTop: 4,
  },

  closeButton: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#101A36",
    justifyContent: "center",
    alignItems: "center",
  },

  option: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0D1B38",
    borderRadius: 17,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#17294B",
  },

  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#14254A",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 13,
  },

  optionText: {
    flex: 1,
  },

  optionTitle: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "600",
  },

  optionDescription: {
    color: "#7180A8",
    fontSize: 12,
    marginTop: 4,
  },

  cancelButton: {
    height: 48,
    borderRadius: 14,
    backgroundColor: "#101A36",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 8,
  },

  cancelText: {
    color: "#AEB9D4",
    fontSize: 15,
    fontWeight: "600",
  },
});

