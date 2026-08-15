import { ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

type Props = {

  children: ReactNode;

};

export default function ScreenContainer({

  children,

}: Props) {

  return (

    <LinearGradient

      colors={[
        '#050816',
        '#08152E',
        '#0A1735',
        '#040812',
      ]}

      start={{
        x:0,
        y:0
      }}

      end={{
        x:1,
        y:1
      }}

      style={styles.container}
    >

      {children}

    </LinearGradient>

  );

}

const styles = StyleSheet.create({

  container:{

    flex:1,

  },

});