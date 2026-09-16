import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router, Stack } from "expo-router";

import ScreenContainer from "@/components/ScreenContainer";
import CarteConversation from "@/components/messagerie/CarteConversation";

import { useAuth } from "@/hooks/useAuth";
import { useContacts } from "@/hooks/useContact";

import {
  obtenirConversations,
  Conversation,
} from "@/services/messagerie/obtenirConversations";

import { Alert } from "react-native";
import { supprimerDocument } 
from 
"@/services/firestoreActions/supprimerDocument";


export default function DiscussionsScreen() {
  const { user } = useAuth();
  const { contacts } = useContacts();

  const [discussions, setDiscussions] = useState<Conversation[]>([]);

  useEffect(() => {
    if (!user?.uid) return;

    const unsubscribe = obtenirConversations(
      user.uid,
      setDiscussions
    );

    return unsubscribe;
  }, [user?.uid]);

  

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />

      <ScreenContainer>
        {/* Header */}

        <View style={styles.header}>
          <View style={styles.leftHeader}>
            <TouchableOpacity
              onPress={() => router.push("../(tabs)")}
              style={styles.backButton}
            >
              <Ionicons
                name="arrow-back"
                size={24}
                color="#2563EB"
              />
            </TouchableOpacity>

            <Text style={styles.title}>Discussion</Text>
          </View>

          <TouchableOpacity
            style={styles.newButton}
            onPress={() =>
              router.push("/messagerie/NouvelleDiscussion")
            }
          >
            <Ionicons
              name="create-outline"
              size={22}
              color="#fff"
            />
          </TouchableOpacity>
        </View>

        {/* Liste */}

        <FlatList
          data={discussions}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{
            paddingTop: 15,
            paddingBottom: 20,
          }}
          renderItem={({ item }) => {
            const contact = contacts.find(
              (c) => c.phone === item.phone
            );

            const nomAffiche =
              contact?.fullName ||
              item.phone ||
              "Numéro inconnu";

            const heure = item.lastMessageAt?.toDate
              ? item.lastMessageAt
                  .toDate()
                  .toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })
              : "";

          

return (
  <CarteConversation
    nom={nomAffiche}
    phone={item.phone}
    dernierMessage={item.lastMessage || "Aucun message"}
    heure={heure}
    nonLus={item.unreadCount || 0}
    onPress={() =>
      router.push({
        pathname: "/messagerie/Conversation",
        params: {
          chatId: item.id,
          uid: item.contactUid,
          nom: nomAffiche,
          phone: item.phone,
        },
      })
    }
    onDelete={() =>
      Alert.alert(
        "Supprimer la discussion",
        `Supprimer la conversation avec ${nomAffiche} ?`,
        [
          { text: "Annuler", style: "cancel" },
          {
            text: "Supprimer",
            style: "destructive",
            onPress: async () => {
              await supprimerDocument("chats", item.id);
            },
          },
        ]
      )
    }
  />
);
          }}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <View style={styles.iconCircle}>
                <Ionicons
                  name="chatbubble-ellipses-outline"
                  size={60}
                  color="#2563EB"
                />
              </View>

              <Text style={styles.emptyTitle}>
                Aucune discussion
              </Text>

              <Text style={styles.emptySubtitle}>
                Commencez une nouvelle conversation.
              </Text>
            </View>
          }
        />
        
      </ScreenContainer>
    </>
  );
}

const styles = StyleSheet.create({
  leftHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  backButton: {
    padding: 6,
  },

  header: {
    paddingTop: 20,
    paddingBottom: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  newButton: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
  },

  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 35,
    marginTop: 80,
  },

  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#DBEAFE",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 25,
  },

  emptyTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#F1EBEB",
    marginBottom: 10,
  },

  emptySubtitle: {
    textAlign: "center",
    color: "#9CA3AF",
    fontSize: 15,
    lineHeight: 22,
  },
});