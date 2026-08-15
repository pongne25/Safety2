import React, { useState } from 'react';

import {
  View,
  StyleSheet,
} from 'react-native';

import ScreenContainer from '@/components/ScreenContainer';
import HeaderHistorique from '@/components/historique/HeaderHistorique';
import FiltreHistorique from '@/components/historique/FiltreHistorique';
import ListeHistorique, {
  HistoriqueItem,
} from '@/components/historique/ListeHistorique';

export default function HistoriqueScreen() {

  const [filtre, setFiltre] = useState('Toutes');

  /**
   * ==========================================
   * Données temporaires
   * ==========================================
   */
  const historiques: HistoriqueItem[] = [

    {
      id: '1',
      type: 'SOS',
      icon: 'warning',
      iconColor: '#FFFFFF',
      iconBackground: '#E5485B',
      title: 'Alerte SOS déclenchée',
      date: "Aujourd'hui, 10:23",
      description: 'Position partagée',
    },

    {
      id: '2',
      type: 'Position',
      icon: 'location',
      iconColor: '#FFFFFF',
      iconBackground: '#3A82F7',
      title: 'Position envoyée',
      date: "Aujourd'hui, 10:15",
      description: 'Manuellement',
    },

    {
      id: '3',
      type: 'Système',
      icon: 'shield-checkmark',
      iconColor: '#FFFFFF',
      iconBackground: '#2FC36E',
      title: 'Vérification sécurité',
      date: 'Hier, 22:10',
      description: 'Tout est normal',
    },

    {
      id: '4',
      type: 'SOS',
      icon: 'warning',
      iconColor: '#FFFFFF',
      iconBackground: '#E5485B',
      title: 'Alerte SOS déclenchée',
      date: 'Hier, 18:42',
      description: 'Position partagée',
    },

    {
      id: '5',
      type: 'Position',
      icon: 'location',
      iconColor: '#FFFFFF',
      iconBackground: '#3A82F7',
      title: 'Position envoyée',
      date: 'Hier, 09:30',
      description: 'Manuellement',
    },

  ];

  /**
   * ==========================================
   * Filtrage
   * ==========================================
   */
  const dataFiltree =
    filtre === 'Toutes'
      ? historiques
      : historiques.filter(
          (item) => item.type === filtre
        );

  return (

    <ScreenContainer>

      <View style={styles.container}>

        <HeaderHistorique total={historiques.length} />

        <FiltreHistorique
          selected={filtre}
          onSelect={setFiltre}
        />

        <ListeHistorique
          data={dataFiltree}
        />

      </View>

    </ScreenContainer>

  );

}

const styles = StyleSheet.create({

  container: {

    flex: 1,

    paddingTop: 55,

    paddingHorizontal: 20,

  },

});