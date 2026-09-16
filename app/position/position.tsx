import React from 'react';

import {
  ActivityIndicator,
  StyleSheet,
  View,
  Text,
} from 'react-native';
import { Stack } from 'expo-router';


import ScreenContainer from '@/components/ScreenContainer';

import CarteMap from '@/components/position/CarteMap';

import useLocation from '@/hooks/useLocation';

export default function PositionScreen() {

  const {

  location,

  adresse,

  loading,

  error,

} = useLocation();

  

  if (loading) {

    return (

      <ScreenContainer>
        
     

        <View style={styles.center}>

          <ActivityIndicator

            size="large"

            color="#2F80ED"

          />

        </View>

      </ScreenContainer>

    );

  }

  if (error) {

    return (


        <View style={styles.center}>

          <Text style={styles.error}>

            {error}

          </Text>

        </View>


    );

  }

return (
  <>
  <Stack.Screen
    options={{
      headerShown: false,
    }}
  />



      
    <CarteMap

    location={location}

    adresse={adresse}

    />

  </>


  );

}

const styles = StyleSheet.create({

  center: {

    flex: 1,

    justifyContent: 'center',

    alignItems: 'center',

  },

  error: {

    color: 'white',

    fontSize: 16,

  },

});