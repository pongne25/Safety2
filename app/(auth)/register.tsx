import React from 'react';

import {
  View,
  StyleSheet,
  ImageBackground,
} from 'react-native';

import RegisterForm from '@/components/auth/RegisterForm';
import { Stack } from 'expo-router';


export default function RegisterScreen() {

  return (
             <>
      <Stack.Screen
        options={{
          headerShown: false,
        }}
      />
    <ImageBackground
        source={require('@/assets/images/background6.jpg')}
        style={styles.container}
        resizeMode="cover">

      <RegisterForm />

    </ImageBackground>

    </>
  );

}


const styles = StyleSheet.create({

  container: {

    flex: 1,

    backgroundColor: '#030A1A',

  },

});