import React from 'react';

import { FlatList } from 'react-native';

import CarteHistorique from './CarteHistorique';

/**
 * ==========================================================
 * ListeHistorique
 * ==========================================================
 */

export interface HistoriqueItem {

  id: string;

  type: 'SOS' | 'Position' | 'Système';

  icon: any;

  iconColor: string;

  iconBackground: string;

  title: string;

  date: string;

  description: string;

}

interface Props {

  data: HistoriqueItem[];

}

export default function ListeHistorique({

  data,

}: Props) {

  return (

    <FlatList

      data={data}

      keyExtractor={(item) => item.id}

      showsVerticalScrollIndicator={false}

      contentContainerStyle={{

        paddingBottom: 120,

      }}

      renderItem={({ item }) => (

        <CarteHistorique

          icon={item.icon}

          iconColor={item.iconColor}

          iconBackground={item.iconBackground}

          title={item.title}

          date={item.date}

          description={item.description}

        />

      )}

    />

  );

}