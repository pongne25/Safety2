import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  FlatList,
  Image,
} from "react-native";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { doc, updateDoc } from "firebase/firestore";
import { createAudioPlayer } from "expo-audio";
import ScreenContainer from "@/components/ScreenContainer";
import { useAuth } from "@/hooks/useAuth";
import { db } from "@/firebase/config";

import {
  obtenirMessages,
  Message,
} from "@/services/messagerie/obtenirMessages";

import { envoyerMessage } from "@/services/messagerie/envoyerMessage";


export default function Conversation() {
  const [message, setMessage] = useState("");

  const { user } = useAuth();

  const { chatId, uid, nom, phone } = useLocalSearchParams();

  const [messages, setMessages] = useState<Message[]>([]);

const playAudio = async (uri: string) => {
  try {
    const player = createAudioPlayer({ uri });
    player.play();
  } catch (error) {
    console.log("Erreur lecture audio :", error);
  }
};

  const listRef = useRef<FlatList>(null);

  const envoyer = async () => {
    if (!message.trim() || !user?.uid) return;

    await envoyerMessage(
      String(chatId),
      user.uid,
      String(uid),
      message
    );

    setMessage("");
  };

  useEffect(() => {
    if (!chatId) return;

    const unsubscribe = obtenirMessages(String(chatId), (data) => {
      setMessages(data);

      setTimeout(() => {
        listRef.current?.scrollToEnd({
          animated: true,
        });
      }, 100);
    });

    if (user?.uid) {
      updateDoc(doc(db, "chats", String(chatId)), {
        [`unreadCount.${user.uid}`]: 0,
      }).catch(() => {});
    }

    return unsubscribe;
  }, [chatId, user?.uid]);

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />

      <ScreenContainer>
        <KeyboardAvoidingView
          style={styles.container}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <View style={styles.header}>
            <TouchableOpacity
              onPress={() => router.back()}
              style={styles.backButton}
            >
              <Ionicons
                name="arrow-back"
                size={24}
                color="#2563EB"
              />
            </TouchableOpacity>

            <View style={styles.contactInfo}>
              <View style={styles.avatar}>
                <Ionicons
                  name="person"
                  size={22}
                  color="#2563EB"
                />
              </View>

              <View>
                <Text style={styles.contactName}>{nom}</Text>

                <Text style={styles.contactPhone}>{phone}</Text>
              </View>
            </View>
          </View>

          <FlatList
            ref={listRef}
            data={messages}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{
              flexGrow: 1,
              padding: 15,
            }}
            renderItem={({ item }) => ( 
              <View
                style={[
                  styles.bubble,
                  item.senderId === user?.uid
                    ? styles.myBubble
                    : styles.otherBubble,
                ]}
              >
                {item.type === "image" ? (
                  <Image
                     source={{ uri: item.mediaUri }}
                      style={{
                        width: 190,
                        height: 230,
                        borderRadius: 1,
                      }}
                      // resizeMode="cover"
                  />
                ) : (
                  <Text
                    style={
                      item.senderId === user?.uid
                        ? styles.myText
                        : styles.otherText
                    }
                  >
                    {item.text}
                  </Text>
                )}

          {item.type === "audio" && (
          <TouchableOpacity
            style={styles.audioBubble}
            onPress={() => playAudio(item.mediaUri!)}
          >
            <Ionicons name="play" size={22} color="#FFF" />
            <Text style={styles.audioText}>Audio</Text>
          </TouchableOpacity>
        )}

              </View>
            )
            
          }
          
  />

          <View style={styles.inputContainer}>
            <TextInput
              value={message}
              onChangeText={setMessage}
              placeholder="Écrire un message..."
              placeholderTextColor="#9CA3AF"
              multiline
              style={styles.input}
            />

            <TouchableOpacity
              style={styles.sendButton}
              onPress={envoyer}
            >
              <Ionicons
                name="send"
                size={21}
                color="#FFF"
              />
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </ScreenContainer>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  header: {
    paddingBottom: 12,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },

  backButton: {
    marginRight: 8,
  },

  contactInfo: {
    flexDirection: "row",
    alignItems: "center",
  },

  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#DBEAFE",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },

  contactName: {
    color: "#FFF",
    fontSize: 17,
    fontWeight: "700",
  },

  contactPhone: {
    color: "#9CA3AF",
  },

  bubble: {
    maxWidth: "78%",
    marginBottom: 10,
    padding: 10,
    borderRadius: 18,
  },

  myBubble: {
    alignSelf: "flex-end",
    backgroundColor: "#2563EB",
  },

  otherBubble: {
    alignSelf: "flex-start",
    backgroundColor: "#FFF",
  },

  myText: {
    color: "#FFF",
  },

  otherText: {
    color: "#111827",
  },

  image: {
    width: 180,
    height: 220,
    borderRadius: 14,
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    marginBottom: 50,
  },

  input: {
    flex: 1,
    backgroundColor: "#F1F5F9",
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 11,
    marginRight: 8,
  },

  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
  },

  audioBubble: {
  flexDirection: "row",
  alignItems: "center",
  backgroundColor: "#2563EB",
  paddingVertical: 10,
  paddingHorizontal: 14,
  borderRadius: 20,
  gap: 8,
},

audioText: {
  color: "#FFF",
  fontSize: 15,
  fontWeight: "600",
},
});