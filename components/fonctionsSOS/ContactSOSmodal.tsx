import React from "react";
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Alert } from "react-native";
import { obtenirUtilisateurParTelephone } 
  from "@/services/messagerie/obtenirUtilisateurParTelephone";

export interface SOSContact {
  id: string;         // id kontak la
  userId?: string;    // UID Firebase itilizate kontak sa nan Safety
  fullName: string;
  phone?: string;
  email?: string;
  relationship?: string;
}

interface ContactSOSModalProps {
  visible: boolean;
  contacts: SOSContact[];
  title?: string;
  subtitle?: string;
  onClose: () => void;
  onSelect: (contact: SOSContact) => void;
}

export default function ContactSOSModal({
  visible,
  contacts,
  title = "Choisir un contact",
  subtitle = "Sélectionnez un contact",
  onClose,
  onSelect,
}: ContactSOSModalProps) {

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modal}>

          {/* HEADER */}
          <View style={styles.header}>
            <View>
             <Text style={styles.title}>
              {title}
            </Text>

            <Text style={styles.subtitle}>
              {subtitle}
            </Text>
            </View>

            <TouchableOpacity
              style={styles.closeButton}
              onPress={onClose}
            >
              <Ionicons
                name="close"
                size={22}
                color="#FFFFFF"
              />
            </TouchableOpacity>
          </View>

          {/* LISTE DES CONTACTS */}

          {contacts.length === 0 ? (
            <View style={styles.empty}>
              <Ionicons
                name="people-outline"
                size={42}
                color="#7181A8"
              />

              <Text style={styles.emptyTitle}>
                Aucun contact disponible
              </Text>

              <Text style={styles.emptyText}>
                Ajoutez d'abord un contact d'urgence.
              </Text>
            </View>
          ) : (
            <FlatList
              data={contacts}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.list}
              renderItem={({ item }) => (
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={styles.contact}


            onPress={async () => {
              if (!item.phone) {
                Alert.alert(
                  "Erreur",
                  "Ce contact n'a pas de numéro."
                );
                return;
              }

              const utilisateurSafety =
                await obtenirUtilisateurParTelephone(item.phone);

              if (!utilisateurSafety) {
                Alert.alert(
                  "Compte Safety introuvable",
                  "Ce contact n'a pas de compte Safety."
                );
                return;
              }

              onSelect({
                ...item,
                userId: utilisateurSafety.uid,
              });
            }}               

          >
                  {/* AVATAR */}

                  <View style={styles.avatar}>
                    <Text style={styles.avatarText}>
                      {item.fullName
                        ?.trim()
                        .charAt(0)
                        .toUpperCase()}
                    </Text>
                  </View>

                  {/* INFOS */}

                  <View style={styles.contactInfo}>
                    <Text style={styles.contactName}>
                      {item.fullName}
                    </Text>

                    <Text style={styles.relationship}>
                      {item.relationship || "Contact"}
                    </Text>

                    {item.phone ? (
                      <Text style={styles.phone}>
                        {item.phone}
                      </Text>
                    ) : null}

                     {item.email ? (
                      <Text style={styles.email}>
                        {item.email}
                      </Text>
                    ) : null}
                  </View>

                  {/* ARROW */}

                  <View style={styles.arrow}>
                    <Ionicons
                      name="chevron-forward"
                      size={21}
                      color="#7D8DB5"
                    />
                  </View>
                </TouchableOpacity>
              )}
            />
          )}

          {/* CANCEL */}

          <TouchableOpacity
            style={styles.cancelButton}
            activeOpacity={0.8}
            onPress={onClose}
          >
            <Text style={styles.cancelText}>
              Annuler
            </Text>
          </TouchableOpacity>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.70)",
    justifyContent: "flex-end",
  },

  modal: {
    backgroundColor: "#080F26",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,

    paddingTop: 24,
    paddingHorizontal: 20,
    paddingBottom: 30,

    maxHeight: "78%",

    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.07)",
  },

  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",

    marginBottom: 22,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 23,
    fontWeight: "700",
  },

  subtitle: {
    color: "#8996B7",
    fontSize: 14,
    marginTop: 6,
  },

  closeButton: {
    width: 38,
    height: 38,

    borderRadius: 19,

    backgroundColor: "rgba(255,255,255,0.08)",

    alignItems: "center",
    justifyContent: "center",
  },

  list: {
    paddingBottom: 10,
  },

  contact: {
    minHeight: 76,

    flexDirection: "row",
    alignItems: "center",

    paddingHorizontal: 14,
    paddingVertical: 11,

    marginBottom: 10,

    borderRadius: 17,

    backgroundColor: "#101A36",

    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
  },

  avatar: {
    width: 50,
    height: 50,

    borderRadius: 25,

    backgroundColor: "#2459D6",

    alignItems: "center",
    justifyContent: "center",

    marginRight: 13,
  },

  avatarText: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "700",
  },

  contactInfo: {
    flex: 1,
  },

  contactName: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },

  relationship: {
    color: "#5FA9FF",
    fontSize: 12,
    marginTop: 3,
  },

  phone: {
    color: "#7886A8",
    fontSize: 12,
    marginTop: 2,
  },

  
  email: {
    color: "#7886A8",
    fontSize: 12,
    marginTop: 2,
  },

  arrow: {
    marginLeft: 8,
  },

  empty: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 45,
  },

  emptyTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    marginTop: 12,
  },

  emptyText: {
    color: "#7886A8",
    fontSize: 13,
    marginTop: 6,
    textAlign: "center",
  },

  cancelButton: {
    height: 54,

    borderRadius: 15,

    backgroundColor: "rgba(255,255,255,0.07)",

    alignItems: "center",
    justifyContent: "center",

    marginTop: 8,
  },

  cancelText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});