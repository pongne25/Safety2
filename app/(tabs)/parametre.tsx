
import ScreenContainer from '@/components/ScreenContainer';
import CarteProfil from '@/components/parametres/CarteProfil';
import LigneParametre from '@/components/parametres/LigneParametre';
import SectionParametre from '@/components/parametres/SectionParametres';
// import SwitchParametre from '@/components/parametres/SwitchParametre';
import AboutScreen from '../parametres/about'
import React, { useState } from 'react';
import { Alert, GestureResponderEvent, ScrollView  } from 'react-native';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import { TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { router } from "expo-router";
import { useAuth } from "@/hooks/useAuth";

export default function ParametreScreen() {

  const [darkMode,setDarkMode] = useState(true);
  const [autoSOS,setAutoSOS] = useState(false);
  const { logout } = useAuth();

  async function handleLogout() {
    try {
      await logout();

      router.replace("/(auth)/login");
    } catch (error) {
      Alert.alert(
        "Erreur",
        "Impossible de se déconnecter."
      );
    }
  }


 function confirmLogout() {
  Alert.alert(
    "Déconnexion",
    "Voulez-vous vraiment vous déconnecter ?",
    [
      {
        text: "Annuler",
        style: "cancel",
      },
      {
        text: "Se déconnecter",
        style: "destructive",
        onPress: async () => {
          await logout();
          router.replace("/(auth)/login");
        },
      },
    ]
  );
}

  return (

    <ScreenContainer>
       <ScrollView
           showsVerticalScrollIndicator={false}
           contentContainerStyle={styles.content}
         >

      <View style={styles.container}>

        <Text style={styles.title}>
          Paramètres
        </Text>

        <Text style={styles.subtitle}>
          Gérez votre sécurité
        </Text>

        <CarteProfil />



<SectionParametre

  title="PREFERENCES"

>


  <LigneParametre

    icon="notifications-outline"

    title="Notifications"
  />


  <LigneParametre

    icon="shield-checkmark-outline"

    title="Sécurité & Confidentialité"
  />


  <LigneParametre

    icon="location-outline"

    title="Zones de sécurité"
  />

  <LigneParametre

    icon="moon-outline"

    title="Apparence"
  />


</SectionParametre>



<TouchableOpacity
  activeOpacity={0.8}
  style={styles.logoutButton}
>
<View style={styles.logoutIconContainer}>
  <View style={styles.glow} />
    <View style={styles.glow2} />


  <Ionicons
    name="log-out-outline"
    size={25}
    color="#FF5C5C"
  />
</View>


  <Text style={styles.logoutText} onPress={confirmLogout}>
    Se déconnecter
  </Text>
</TouchableOpacity>


<SectionParametre

  title="AUTRE"

>


  <LigneParametre

    icon="help"

    title="Aide"
  />


  <LigneParametre

    icon="information-circle-outline"

    title="A propos de Safety"

    onPress={() => router.push("/parametres/about")}

  />


</SectionParametre>

{/* 
<TouchableOpacity
  activeOpacity={0.8}
  style={styles.logoutButton}
>
<View style={styles.logoutIconContainer}>
  <View style={styles.glow} />
    <View style={styles.glow2} />


  <Ionicons
    name="log-out-outline"
    size={25}
    color="#FF5C5C"
  />
</View>


  <Text style={styles.logoutText} onPress={confirmLogout}>
    Se déconnecter
  </Text>
</TouchableOpacity> */}

{/* <SectionParametre

  title="SÉCURITÉ"

> */}

{/* 
  <SwitchParametre

    title="Confirmation SOS"

    description="Demander une confirmation avant l'envoi"

    value={autoSOS}

    onChange={setAutoSOS}

  />



  <SwitchParametre

    title="Détection automatique"

    description="Détecter les situations dangereuses"

    value={darkMode}

    onChange={setDarkMode}

  /> */}


{/* </SectionParametre> */}

      </View>


  </ScrollView>
  </ScreenContainer>

  );

}

const styles = StyleSheet.create({

  container: {

    flex: 1,
    
  },

   content: {

  paddingBottom: 40,
  flexGrow:1,

},

  title: {

    color: 'white',

    fontSize: 26,

    fontWeight: '700',

  },

  subtitle: {

    color: '#9AA7C8',

    marginTop: 4,

    fontSize: 15,

  },

  logoutButton: {
  height: 65,
  backgroundColor: '#14203b',
  borderRadius: 18,
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 18,
  marginTop: -7,
},

logoutIconContainer: {
  width: 28,
  height: 28,
  justifyContent: 'center',
  alignItems: 'center',
},

glow: { 
  position: 'absolute',
  width: 40,
  height: 40,
  borderRadius: 20,
  backgroundColor: '#FF5C5C',
  opacity: 0.15,
},

glow2: {
  position: 'absolute',
  width: 30,
  height: 30,
  borderRadius: 15,
  backgroundColor: '#FFFFFF',
  opacity: 0.1,
},

logoutText: {
  color: '#FF5C5C',
  fontSize: 16,
  fontWeight: '600',
  marginLeft: 12,
},

});