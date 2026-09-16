import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from "@/hooks/useAuth";
import { router } from 'expo-router';
import React, { useEffect, useState } from "react";
import {
  obtenirConversations,
} from "@/services/messagerie/obtenirConversations";
import { Image } from 'react-native';


export default function EnTeteAccueil(){

  
  const { user } = useAuth();
const [nouveauxMessages, setNouveauxMessages] = useState(0);

useEffect(() => {
  if (!user?.uid) return;

  const unsubscribe = obtenirConversations(user.uid, (conversations) => {
    const total = conversations.reduce(
      (sum, c: any) => sum + (c.unreadCount || 0),
      0
    );

    setNouveauxMessages(total);
  });

  return unsubscribe;
}, [user?.uid]);

  return (

    <View style={styles.container}>

      {/* Partie gauche */} 
      <View style={styles.leftContainer}>

    
    <Image
    source={require("@/assets/images/logoSafety.png")}
    style={styles.title}
    
  />
        <Text style={styles.subtitle2}>
         Votre sécurié est notre priorité
          </Text>

      

        <Text style={styles.subtitle1}>
      Bonjour, {user?.firstName ?? "Utilisateur"} 👋
    
        </Text> 
        

  

      </View>

      {/* Bouton notification */}
      <TouchableOpacity
      activeOpacity={0.8}
      style={styles.notificationButton}
      onPress={() => router.push("/messagerie/Discussions")}
    >
      <Ionicons
        name="chatbubble-ellipses-outline"
        size={28}
        color="#FFFFFF"
      />

      {nouveauxMessages > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {nouveauxMessages > 99 ? "99+" : nouveauxMessages}
          </Text>
        </View>
      )}
    </TouchableOpacity>

    </View>

  );

}

const styles = StyleSheet.create({

  container: {

    flexDirection: 'row',

    justifyContent: 'space-between',

    alignItems: 'flex-start',

    marginBottom: 45,

  },

  leftContainer: {

    flex: 1,

  },

  title: {

    width: 170,
      height: 60,
      resizeMode: "contain",
      left:-20,
      top:-10
  },

  wave: {

    fontSize: 24,

  },

  subtitle1: {

    color: '#b3bcd4',

    fontSize: 18,

    lineHeight: 28,

    fontWeight:'700',

  },

    subtitle2: {

    color: '#9AA4BF',

    fontSize: 13,

    lineHeight: 28,

  },

  notificationButton: {

    width: 50,

    height: 50,

    borderRadius: 20,

    backgroundColor: 'rgba(52,72,126,0.30)',

    borderWidth: 1,

    borderColor: 'rgba(124,153,255,0.25)',

    justifyContent: 'center',

    alignItems: 'center',

  },

  badge: {

    position: 'absolute',

    top: 3,

    right: 4,

    width: 15,

    height: 17,

    borderRadius: 9,

    backgroundColor: '#FF3B30',

    justifyContent: 'center',

    alignItems: 'center',

  },

  badgeText: {

    color: '#FFFFFF',

    fontSize: 10,

    fontWeight: '700',

  },

});