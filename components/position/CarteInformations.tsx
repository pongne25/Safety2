import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';

import * as Location from 'expo-location';

import { Ionicons } from '@expo/vector-icons';

/**
 * ==========================================================
 * CarteInformations
 *
 * Carte repliable contenant les informations GPS
 * ==========================================================
 */

if (

  Platform.OS === 'android' &&

  UIManager.setLayoutAnimationEnabledExperimental

) {

  UIManager.setLayoutAnimationEnabledExperimental(true);

}

interface Props {

  location: Location.LocationObject | null;

  adresse: Location.LocationGeocodedAddress | null;

}

export default function CarteInformations({

  location,

  adresse,

}: Props) {

  const [expanded, setExpanded] = useState(false);

  if (!location) return null;

  const heure = new Date(

    location.timestamp

  ).toLocaleTimeString();

  const toggle = () => {

    LayoutAnimation.configureNext(

      LayoutAnimation.Presets.easeInEaseOut

    );

    setExpanded(!expanded);

  };

  const lieu =

    adresse?.street ||

    adresse?.name ||

    'Lieu inconnu';

  const quartier =

    adresse?.district ||

    adresse?.subregion ||

    'Non disponible';

  const commune =

    adresse?.city ||

    adresse?.region ||

    'Non disponible';

  const pays =

    adresse?.country ||

    'Non disponible';

  return (

    <View style={styles.container}>

      {/* HEADER */}

      <TouchableOpacity

        activeOpacity={0.8}

        style={styles.header}

        onPress={toggle}

      >

        <View style={styles.leftHeader}>

          <Ionicons

            name="location"

            color="#2F80ED"

            size={20}

          />

          <View style={{ marginLeft: 12 }}>

            <Text style={styles.title}>

              Position actuelle

            </Text>

            <Text style={styles.subtitle} numberOfLines={1}>
                Votre position en temps réel

            </Text>

          </View>

        </View>

        <Ionicons

          name={

            expanded

              ? 'chevron-up'

              : 'chevron-down'

          }

          color="#FFFFFF"

          size={22}

        />

      </TouchableOpacity>

      {/* CONTENU */}

      {

        expanded &&

        <View style={styles.content}>

          <Info

            icon="location-outline"

            label="Lieu"

            value={lieu}

          />

          <Info

            icon="business-outline"

            label="Quartier"

            value={quartier}

          />

          <Info

            icon="home-outline"

            label="Commune"

            value={commune}

          />

          <Info

            icon="earth-outline"

            label="Pays"

            value={pays}

          />

          <Info

            icon="locate-outline"

            label="Précision"

            value={`${Math.round(location.coords.accuracy ?? 0)} m`}

          />

          <Info

            icon="time-outline"

            label="Mise à jour"

            value={heure}

          />

        </View>

      }

    </View>

  );

}

interface InfoProps {

  icon: keyof typeof Ionicons.glyphMap;

  label: string;

  value: string;

}

function Info({

  icon,

  label,

  value,

}: InfoProps) {

  return (

    <View style={styles.infoRow}>

      <Ionicons

        name={icon}

        size={18}

        color="#2F80ED"

      />

      <View style={styles.infoText}>

        <Text style={styles.label}>

          {label}

        </Text>

        <Text style={styles.value}>

          {value}

        </Text>

      </View>

    </View>

  );

}

const styles = StyleSheet.create({

  container: {

    position: 'absolute',

    left: 12,

    right: 12,

    bottom: 12,

    backgroundColor: '#172543',

    opacity:0.9,

    borderRadius: 22,

    borderWidth: 1,

    borderColor: '#23365D',

    overflow: 'hidden',


  },

  header: {

    flexDirection: 'row',

    justifyContent: 'space-between',

    alignItems: 'center',

    padding: 18,

  },

  leftHeader: {

    flexDirection: 'row',

    alignItems: 'center',

    flex: 1,

  },

  title: {

    color: '#FFFFFF',

    fontSize: 17,

    fontWeight: '700',

  },

  subtitle: {

    color: '#8FA2C8',

    marginTop: 2,

    fontSize: 13,

  },

  content: {

    paddingHorizontal: 18,

    paddingBottom: 20,

  },

  infoRow: {

    flexDirection: 'row',

    alignItems: 'flex-start',

    marginTop: 16,

  },

  infoText: {

    marginLeft: 12,

    flex: 1,

  },

  label: {

    color: '#8FA2C8',

    fontSize: 12,

  },

  value: {

    color: '#FFFFFF',

    fontSize: 15,

    fontWeight: '600',

    marginTop: 3,

  },

});