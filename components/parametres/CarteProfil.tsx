import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';

import { useAuth } from '@/hooks/useAuth';

export default function CarteProfil() {

  const { user } = useAuth();

  const [photo, setPhoto] = useState<string | null>(
    user?.photoURL ?? null
  );

  async function choisirPhoto() {

    try {

      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {

        Alert.alert(
          'Permission requise',
          'Veuillez autoriser Safety à accéder à vos photos.'
        );

        return;
      }

      const result =
        await ImagePicker.launchImageLibraryAsync({

          mediaTypes: ['images'],

          allowsEditing: true,

          aspect: [1, 1],

          quality: 0.8,

        });

      if (!result.canceled) {

        const uri =
          result.assets[0].uri;

        setPhoto(uri);

        // Pour le moment la photo est conservée
        // localement dans l'application.
        //
        // Plus tard, nous pourrons l'envoyer
        // vers Firebase Storage et enregistrer
        // l'URL dans users/{uid}.photoURL.
      }

    } catch (error) {

      console.error(
        'Erreur sélection photo :',
        error
      );

      Alert.alert(
        'Erreur',
        'Impossible de sélectionner la photo.'
      );
    }
  }

  const firstName =
    user?.firstName?.trim() || 'Prénom';

  const lastName =
    user?.lastName?.trim() || 'Nom';

  const fullName =
    `${firstName} ${lastName}`;

  const phone =
    user?.phone || 'Téléphone non renseigné';

  return (

    <TouchableOpacity
      activeOpacity={0.9}
      style={styles.card}
      onPress={choisirPhoto}
    >

      {/* Partie gauche */}
      <View style={styles.left}>

        {/* Avatar */}
        <View style={styles.avatarContainer}>

          {photo ? (

            <Image
              source={{ uri: photo }}
              style={styles.avatar}
            />

          ) : (

            <View style={styles.emptyAvatar}>

              <Ionicons
                name="person-outline"
                size={34}
                color="#9AA9C8"
              />

            </View>

          )}

          {/* Bouton caméra */}
          <View style={styles.cameraButton}>

            <Ionicons
              name="camera"
              size={14}
              color="#FFFFFF"
            />

          </View>

        </View>

        {/* Informations */}
        <View style={styles.info}>

          <Text
            style={styles.name}
            numberOfLines={1}
          >
            {fullName}
          </Text>

          <Text style={styles.phone}>
            {phone}
          </Text>

          <Text style={styles.editText}>
            Modifier le profil
          </Text>

        </View>

      </View>

      {/* Flèche */}
      <Ionicons
        name="chevron-forward"
        size={22}
        color="#93A2C8"
      />

    </TouchableOpacity>

  );
}

const styles = StyleSheet.create({

  card: {

    minHeight: 92,

    borderRadius: 18,

    backgroundColor: '#10203f',

    paddingHorizontal: 16,

    paddingVertical: 10,

    flexDirection: 'row',

    justifyContent: 'space-between',

    alignItems: 'center',

    marginTop: 18,

    marginBottom: 20,

  },

  left: {

    flexDirection: 'row',

    alignItems: 'center',

    flex: 1,

  },

  avatarContainer: {

    position: 'relative',

    width: 68,

    height: 68,

  },

  avatar: {

    width: 68,

    height: 68,

    borderRadius: 34,

  },

  emptyAvatar: {

    width: 68,

    height: 68,

    borderRadius: 34,

    backgroundColor: '#182A4B',

    borderWidth: 1,

    borderColor: '#34476B',

    justifyContent: 'center',

    alignItems: 'center',

  },

  cameraButton: {

    position: 'absolute',

    right: -2,

    bottom: -2,

    width: 25,

    height: 25,

    borderRadius: 13,

    backgroundColor: '#4F6FFF',

    borderWidth: 2,

    borderColor: '#10203f',

    justifyContent: 'center',

    alignItems: 'center',

  },

  info: {

    marginLeft: 14,

    flex: 1,

  },

  name: {

    color: '#FFFFFF',

    fontSize: 19,

    fontWeight: '700',

  },

  phone: {

    color: '#A9B5D1',

    marginTop: 4,

    fontSize: 14,

  },

  editText: {

    color: '#718DFF',

    marginTop: 3,

    fontSize: 12,

    fontWeight: '500',

  },

});