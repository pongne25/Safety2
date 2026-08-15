import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

/**
 * ==========================================================
 * FiltreHistorique
 *
 * Barre de filtres
 * ==========================================================
 */

const filtres = [
  'Toutes',
  'SOS',
  'Position',
  'Système',
];

interface Props {

  selected: string;

  onSelect: (filtre: string) => void;

}

export default function FiltreHistorique({

  selected,

  onSelect,

}: Props) {

  return (

    <View style={styles.container}>

      {

        filtres.map((item) => (

          <TouchableOpacity

            key={item}

            activeOpacity={0.85}

            onPress={() => onSelect(item)}

            style={[

              styles.button,

              selected === item && styles.buttonActive,

            ]}

          >

            <Text

              style={[

                styles.text,

                selected === item && styles.textActive,

              ]}

            >

              {item}

            </Text>

          </TouchableOpacity>

        ))

      }

    </View>

  );

}

const styles = StyleSheet.create({

  container: {
    top:10,
    height: 46,

    backgroundColor: '#101B36',

    borderRadius: 23,

    flexDirection: 'row',

    alignItems: 'center',

    padding: 4,

    marginBottom: 22,

  },

  button: {

    flex: 1,

    height: 38,

    borderRadius: 19,

    justifyContent: 'center',

    alignItems: 'center',

  },

  buttonActive: {

  backgroundColor: '#4B63FF',

  shadowColor: '#4B63FF',

  shadowOpacity: 0.45,

  shadowRadius: 12,

  shadowOffset: {
    width: 0,
    height: 4,
  },

  elevation: 8,

},

  text: {

    color: '#97A6C8',

    fontSize: 14,

    fontWeight: '600',

  },

  textActive: {

    color: '#FFFFFF',

  },

});