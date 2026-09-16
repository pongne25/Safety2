import React from 'react';
import {
  View,
  StyleSheet,
} from 'react-native';

import { BottomTabBarProps } from '@react-navigation/bottom-tabs';

import FondNavigation from './FondNavigation';
import BoutonNavigation from './BoutonNavigation';

/**
 * Barre de navigation personnalisée
 */

export default function BarreNavigation({

  state,
  descriptors,
  navigation,

}: BottomTabBarProps) {

  return (

    <View
      pointerEvents="box-none"
      style={styles.wrapper}
    >

      {/* Fond */}
      <FondNavigation />

      {/* Boutons */}
      <View style={styles.buttons}>

        {state.routes.map((route, index) => {

          const isFocused = state.index === index;

          const options = descriptors[route.key].options;

          function onPress() {

            const event = navigation.emit({

              type: 'tabPress',

              target: route.key,

              canPreventDefault: true,

            });

            if (!isFocused && !event.defaultPrevented) {

              navigation.navigate(route.name);

            }

          }

          return (

            <BoutonNavigation

              key={route.key}

              routeName={route.name}

              label={options.title ?? route.name}

              active={isFocused}

              onPress={onPress}

            />

          );

        })}

      </View>

    </View>

  );

}

const styles = StyleSheet.create({

  wrapper: {

    position: 'absolute',

    left: 22,

    right: 22,

    bottom: 7,

    height: 90,

    justifyContent: 'center',

    flex: 1,
  
    alignItems: 'center',




  },

  buttons: {

    position: 'absolute',

    width: '100%',

    height: '100%',

    flexDirection: 'row',

    alignItems: 'center',

    justifyContent: 'space-evenly', 

    flex:1,
    


  },

});