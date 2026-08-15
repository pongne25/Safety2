import React from 'react';

import {
  StyleSheet,
  View,
} from 'react-native';

import LoginForm from '@/components/auth/LoginForm';
import ScreenContainer from '@/components/ScreenContainer';
import { Stack } from 'expo-router';
import { ImageBackground } from 'react-native';


export default function LoginScreen() {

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

      <LoginForm />

    </ImageBackground>

    </>


  );

}


const styles = StyleSheet.create({

  container: {
    marginTop:30,
    flex: 1,
  },

});