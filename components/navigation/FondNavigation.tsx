import React from 'react';

import {
  View,
  StyleSheet,
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';


/**
 * ==========================================================
 * Fond de la barre de navigation
 *
 * Reproduit :
 * - Carte flottante
 * - Fond bleu nuit premium
 * - Coins très arrondis
 * - Ombre douce
 * - Effet profondeur
 *
 * Ce composant ne contient aucun bouton.
 * Il sert uniquement de support visuel.
 * ==========================================================
 */


export default function FondNavigation() {


  return (

    <View style={styles.shadowContainer}>


      <LinearGradient

        colors={[
          '#07153d',
          '#081226',
        ]}

        start={{
          x: 0,
          y: 1,
        }}

        end={{
          x: 1.5,
          y: 1,
        }}

        style={styles.background}

      />


    </View>

  );

}



const styles = StyleSheet.create({


  /**
   * Conteneur qui crée l'effet flottant
   */
  shadowContainer: {

    position: 'absolute',

    width: '110%',

    height: '105%',

    borderRadius: 42,


    shadowColor: '#213d97',

    shadowOffset: {
      width: 2,
      height: 20,
    },

    shadowOpacity: 0.35,

    shadowRadius: 18,

    elevation: 18,

  },


  /**
   * Carte principale
   */
  background: {

    flex: 1,

    borderRadius: 25,


    /**
     * Bordure légère pour donner
     * un effet verre premium
     */
    borderWidth: 1,

    borderColor: 'rgba(150, 123, 123, 0.24)',

  },


});