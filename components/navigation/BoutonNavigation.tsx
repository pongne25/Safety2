import React, {
  useEffect,
  useRef,
} from 'react';


import {
  View,
  Text,
  TouchableWithoutFeedback,
  StyleSheet,
  Animated,
} from 'react-native';


import { Ionicons } from '@expo/vector-icons';



/**
 * ==========================================================
 * Bouton individuel de navigation
 *
 * Gère :
 * - Icône
 * - Texte
 * - Etat actif / inactif
 * - Animation d'apparition
 * - Halo lumineux
 * - Effet premium
 *
 * Chaque bouton est indépendant.
 * ==========================================================
 */


interface Props {

  routeName: string;

  label: string;

  active: boolean;

  onPress: () => void;

}



export default function BoutonNavigation({

  routeName,

  label,

  active,

  onPress,

}: Props) {



  /**
   * Animation du bouton actif
   */
  const scale = useRef(

    new Animated.Value(active ? 1 : 0.9)

  ).current;



  /**
   * Opacité du texte
   */
  const opacity = useRef(

    new Animated.Value(active ? 1 : 0)

  ).current;



  /**
   * Animation quand l'état change
   */
  useEffect(() => {


    Animated.parallel([


      Animated.spring(

        scale,

        {

          toValue: active ? 1 : 0.9,

          useNativeDriver: true,

          friction: 6,

        }

      ),



      Animated.timing(

        opacity,

        {

          toValue: 1,

          duration: 250,

          useNativeDriver: true,

        }

      )


    ]).start();



  }, [active]);





  /**
   * Détermine l'icône selon la page
   */
  function getIcon() {


    switch(routeName) {


      case 'index':

        return 'home';



      case 'contact':

        return 'people';



      case 'historique':

        return 'time';



      case 'parametre':

        return 'settings';



      default:

        return 'ellipse';

    }


  }





  return (


    <TouchableWithoutFeedback

      onPress={onPress}

    >


      <Animated.View

        style={[

          styles.container,

          {

            transform: [

              {

                scale,

              },

            ],

          },


        ]}

      >



        {/* Halo derrière l'icône active */}

        {active && (

          <View

            style={styles.glow}

          />

        )}



        {/* Icône */}

        <Ionicons

          name={getIcon() as any}

          size={30}

          color={

            active

              ? '#45A8FF'
              : '#7a91be'

          }

        />




        {/* Texte visible seulement actif */}

        <Animated.View

          style={{

            opacity,

          }}

        >

          <Text

            style={[

              styles.label,

              {

                color: active

                  ? '#FFFFFF'

                  : '#75829C',

              },

            ]}

          >

            {label}


          </Text>


        </Animated.View>



      </Animated.View>


    </TouchableWithoutFeedback>


  );

}





const styles = StyleSheet.create({


  container: {

    height: '100%',

    flex:1,

    justifyContent: 'center',

    borderRadius: 32,


    alignItems: 'center',

    margin:10,

    flexDirection: 'column',

    paddingBottom:16

  },



  /**
   * Halo lumineux autour de l'icône active
   */
  glow: {

    position: 'absolute',

    width: 67,

    height: 67,

    borderRadius: 12,

    backgroundColor: '#132b5f',

    borderWidth:0.5,

    borderColor:'rgba(255,255,255,0.06)',

    shadowColor:'#3886e6',

    shadowOpacity:0.55,

    shadowRadius:7,

    shadowOffset:{
        width:1,
        height:1,
    },

    elevation:6,

  },




  label: {


    fontSize: 11,


    marginTop: 3,


    fontWeight: '600',

  },


});