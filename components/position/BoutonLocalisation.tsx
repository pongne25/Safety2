import React from 'react';

import {
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

/**
 * ==========================================================
 * BoutonLocalisation
 *
 * Recentre la carte sur la position actuelle
 * ==========================================================
 */

interface Props {

  onPress: () => void;

}

export default function BoutonLocalisation({

  onPress,

}: Props) {

  return (

    <TouchableOpacity

      activeOpacity={0.85}

      style={styles.container}

      onPress={onPress}

    >

      <Ionicons

        name="locate"

        size={24}

        color="#FFFFFF"

      />

    </TouchableOpacity>

  );

}

const styles = StyleSheet.create({

  container: {

    position: 'absolute',

    right: 18,

    bottom: 220,

    width: 56,

    height: 56,

    borderRadius: 28,

    backgroundColor: '#2563EB',

    justifyContent: 'center',

    alignItems: 'center',

    shadowColor: '#2563EB',

    shadowOpacity: 0.35,

    shadowRadius: 10,

    shadowOffset: {

      width: 0,

      height: 4,

    },

    elevation: 10,

  },

});