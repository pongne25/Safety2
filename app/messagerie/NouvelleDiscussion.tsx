import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router, Stack } from "expo-router";
import { verifierContactSafety } from "@/services/messagerie/verifierContactSafety";
import { useContacts } from "@/hooks/useContact";

import { useAuth } from "@/hooks/useAuth";
import { obtenirUtilisateurParTelephone } from "@/services/messagerie/obtenirUtilisateurParTelephone";
import { obtenirOuCreerConversation } from "@/services/messagerie/obtenirOuCreerConversation";


export default function NouvelleDiscussion() {
  const { user } = useAuth();
  const { contacts } = useContacts();

async function selectionContact(contact: any) {
  const utilisateur = await obtenirUtilisateurParTelephone(contact.phone);

  if (!utilisateur) {
    Alert.alert(
      "Contact introuvable",
      "Ce contact n'a pas de compte Safety. Voulez-vous lui demander d'en créer un ?"
    );
    return;
  }

const chatId = await obtenirOuCreerConversation(
  user!.uid,
  utilisateur.uid,
  contact.fullName
);

  router.push({
    pathname: "/messagerie/Conversation",
    params: {
      chatId,
        nom: contact.fullName,
      phone: utilisateur.phone,
    },
  });
}

  return (

    <>
      <Stack.Screen
        options={{
          headerShown: false,
        }}
      />
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#2563EB" />
        </TouchableOpacity>

        <Text style={styles.title}>Nouvelle discussion</Text>
      </View>

      <FlatList
        data={contacts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() => selectionContact(item)}
          >
            <Ionicons
              name="person-circle"
              size={42}
              color="#2563EB"
            />

            <View style={{ marginLeft: 12 }}>
              <Text style={styles.name}>{item.fullName}</Text>
              <Text style={styles.phone}>{item.phone}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  header: {
    paddingTop: 70,
    paddingHorizontal: 20,
    paddingBottom: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  phone: {
    color: "#6B7280",
    marginTop: 2,
  },
});