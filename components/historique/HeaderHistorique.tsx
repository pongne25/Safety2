import React from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

/**
 * ==========================================================
 * HeaderHistorique
 *
 * Affiche :
 * - Le titre
 * - Le nombre d'événements
 * ==========================================================
 */

interface Props {
  total: number;
}

export default function HeaderHistorique({ total }: Props) {

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Historique
      </Text>

      <Text style={styles.subtitle}>
        {total} alertes enregistrées
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    
    marginBottom: 22,

  },

  title: {
    top:15,
    color: '#FFFFFF',

    fontSize: 26,

    fontWeight: '700',

  },

  subtitle: {

    marginTop: 4,
    top:15,

    color: '#8E9BB8',

    fontSize: 13,

    fontWeight: '500',

  },

});