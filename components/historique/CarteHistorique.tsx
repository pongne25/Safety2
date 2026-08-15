import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

/**
 * ==========================================================
 * CarteHistorique
 *
 * Affiche un événement de l'historique
 * ==========================================================
 */

interface Props {

  icon: keyof typeof Ionicons.glyphMap;

  iconColor: string;

  iconBackground: string;

  title: string;

  date: string;

  description: string;

  onPress?: () => void;

}

export default function CarteHistorique({

  icon,

  iconColor,

  iconBackground,

  title,

  date,

  description,

  onPress,

}: Props) {

  return (

    <TouchableOpacity

      activeOpacity={0.85}

      style={styles.card}

      onPress={onPress}

    >

      {/* Icône */}

      <View
        style={[
          styles.iconContainer,
          {
            backgroundColor: iconBackground,
          },
        ]}
      >
        <Ionicons
          name={icon}
          size={22}
          color={iconColor}
        />
      </View>

      {/* Informations */}

      <View style={styles.content}>

        <Text
          style={styles.title}
          numberOfLines={1}
        >
          {title}
        </Text>

        <Text style={styles.date}>
          {date}
        </Text>

        <Text style={styles.description}>
          {description}
        </Text>

      </View>

      {/* Flèche */}

      <Ionicons
        name="chevron-forward"
        size={20}
        color="#8E9BB8"
      />

    </TouchableOpacity>

  );

}

const styles = StyleSheet.create({

  card: {

    height: 110,

    backgroundColor: '#10203f',

    borderRadius: 18,

    flexDirection: 'row',

    alignItems: 'center',

    paddingHorizontal: 16,

    marginBottom: 5,

    borderWidth: 0.2,

    borderColor: '#22345B',

  },

  iconContainer: {

    width: 48,

    height: 48,

    borderRadius: 24,

    justifyContent: 'center',

    alignItems: 'center',

  },

  content: {

    flex: 1,

    marginLeft: 14,

    marginRight: 10,

  },

  title: {

    color: '#FFFFFF',

    fontSize: 16,

    fontWeight: '700',

  },

  date: {

    color: '#93A2C8',

    fontSize: 12,

    marginTop: 8,

  },

  description: {

    color: '#C7D1E6',

    fontSize: 13,

    marginTop: 15,

  },

});