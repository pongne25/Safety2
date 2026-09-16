import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Alert } from "react-native";
import { supprimerDocument } 
from 
"@/services/firestoreActions/supprimerDocument";

import { useContacts } from "@/hooks/useContact";

interface Props {
  contact: any;
  isEmergency?:boolean;
}

/**
 * ==========================================================
 * Carte Contact
 *
 * Affichage premium inspiré de la maquette.
 * ==========================================================
 */

export default function ContactCard({ 
  contact, 
  isEmergency = false,
}: Props) {

  /**
   * Initiales
   */
  const initials = contact.fullName
    ?.trim()
    .split(' ')
    .map((word: string) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  /**
   * Numéro formaté
   */
  const formattedPhone =
    contact.phone?.replace(
        /(\d{2})(?=\d)/g,
      '$1 '
    );
    const { deleteContact } = useContacts();
    
   async function confirmerSuppression() {
  Alert.alert(
    "Supprimer le contact",
    `Voulez-vous supprimer ${contact.fullName} ?`,
    [
      { text: "Annuler", style: "cancel" },
      {
        text: "Supprimer",
        style: "destructive",
        onPress: async () => {
          try {
            await deleteContact(contact.id);
          } catch (error) {
            console.error(error);
            Alert.alert("Erreur", "Impossible de supprimer le contact.");
          }
        },
      },
    ]
  );
}

  return (

    <LinearGradient

      colors={[
        '#1A2D57',
        '#121F40',
        '#0F1831',
      ]}

      start={{
        x: 0,
        y: 0,
      }}

      end={{
        x: 1,
        y: 1,
      }}

      style={styles.card}

    >

      {/* =======================================
          Partie gauche
      ======================================== */}

      <View style={styles.leftSection}>

        {/* Avatar */}

        <View style={styles.avatar}>

          <Text style={styles.initials}>
            {initials}
          </Text>

        </View>

        {/* Informations */}

        <View style={styles.info}>

          <Text style={styles.name}>
            {contact.fullName}
          </Text>

          <Text style={styles.phone}>
            +509 {formattedPhone}
          </Text>

          <Text style={styles.relationship}>
            {contact.relationship}
          </Text>

          <View style={styles.statusContainer}>

              <View style={styles.statusDot}/>

              <Text style={styles.statusText}>
                  Disponible
              </Text>

          </View>

        </View>

      </View>

      {/* =======================================
          Boutons
      ======================================== */}

<View style={styles.actions}>
  {isEmergency ? (
    <View style={styles.actionButton}>
      <Ionicons
        name="help-buoy-sharp"
        size={35}
        color="red"
      />

    </View>
  ) : (
    <>
      <TouchableOpacity
        style={styles.actionButton}
        onPress={confirmerSuppression}
      >
        <Ionicons
          name="trash-outline"
          size={20}
          color="#FF6B6B"
        />
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.actionButton,
          styles.messageButton,
        ]}
      >
        <Ionicons
          name="chatbubble-ellipses"
          size={20}
          color="#FFFFFF"
        />
      </TouchableOpacity>
    </>
  )}
</View>

    </LinearGradient>

  );

}



const styles = StyleSheet.create({

  /**
   * ==========================================================
   * Carte principale
   * ==========================================================
   */
  card: {

    flexDirection: 'row',

    alignItems: 'center',

    justifyContent: 'space-between',
 
    paddingHorizontal: 7,

    paddingVertical: 12,

    marginBottom: 8,

    borderRadius: 20,

    borderWidth: 1,

    borderColor: 'rgba(255,255,255,0.05)',

    shadowColor: '#000',

    shadowOpacity: 0.35,

    shadowRadius: 12,

    shadowOffset: {
      width: 0,
      height: 6,
    },

    elevation: 8,

  },



  /**
   * ==========================================================
   * Partie gauche
   * ==========================================================
   */
  leftSection: {

    flexDirection: 'row',

    alignItems: 'center',

    flex: 1,

  },



  /**
   * Avatar
   */

avatar:{

  width:55,

  height:55,

  borderRadius:27,

  backgroundColor:'#324e86',

  borderWidth:2,

  borderColor:'rgba(255,255,255,0.08)',

  justifyContent:'center',

  alignItems:'center',

  marginRight:16,

  },



  initials: {

color:'white',

  fontSize:25,

  fontWeight:'500',

  letterSpacing:1,


  },



  /**
   * ==========================================================
   * Informations
   *- ==========================================================
   */
  info: {

    flex: 1,

  },



  name: {

    color: '#FFFFFF',

    fontWeight: '500',

    fontSize: 18,

    marginBottom: 4,

  },



  phone: {

    color: '#B6C4E3',

    fontSize: 13,

    marginBottom: 4,

  },



  relationship: {

    color: '#7E8DAE',

    fontSize: 12,

    fontWeight: '500',

  },



  /**
   * ==========================================================
   * Boutons
   * ==========================================================
   */
  actions: {

    flexDirection: 'row',

    alignItems: 'center',

  },



  /**
   * Bouton rond
   */
actionButton:{

    width:40,

    height:40,

    borderRadius:20,

    backgroundColor:'#223A6D',

    justifyContent:'center',

    alignItems:'center',

    marginLeft:10,

    borderWidth:1,

    borderColor:'rgba(255,255,255,0.06)',

    shadowColor:'#61A9FF',

    shadowOpacity:0.35,

    shadowRadius:10,

    shadowOffset:{
        width:0,
        height:3,
    },

    elevation:6,


  },



  /**
   * Bouton message
   */
  messageButton: {

    backgroundColor: '#242A4D',

    shadowColor: '#A95DFF',

  },

  statusContainer:{

    flexDirection:'row',

    alignItems:'center',

    marginTop:6,

},

statusDot:{

    width:8,

    height:8,

    borderRadius:4,

    backgroundColor:'#42E58D',

    marginRight:6,

},

statusText:{

    color:'#8FA0C4',

    fontSize:12,

},

});