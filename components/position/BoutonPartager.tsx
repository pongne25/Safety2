import React from 'react';

import {
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

/**
 * ==========================================================
 * BoutonPartager
 *
 * Ouvre le menu de partage
 * ==========================================================
 */

interface Props {

  onPress: () => void;

}

export default function BoutonPartager({

  onPress,

}: Props) {

  return (

    <TouchableOpacity

      activeOpacity={0.85}

      style={styles.container}

      onPress={onPress}

    >

      <Ionicons

        name="share-social"

        size={22}

        color="#FFFFFF"

      />

    </TouchableOpacity>

  );

}

const styles = StyleSheet.create({

  container: {

    position: 'absolute',

    right: 18,

    bottom: 150,

    width: 56,

    height: 56,

    borderRadius: 28,

    backgroundColor: '#10B981',

    justifyContent: 'center',

    alignItems: 'center',

    shadowColor: '#10B981',

    shadowOpacity: 0.35,

    shadowRadius: 10,

    shadowOffset: {

      width: 0,

      height: 4,

    },

    elevation: 10,

  },

});