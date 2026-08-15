import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';


/**
 * ==========================================================
 * LigneParametre
 *
 * Ligne réutilisable pour la page Paramètres
 *
 * Affiche :
 * - Icône
 * - Titre
 * - Description
 * - Flèche navigation
 *
 * ==========================================================
 */


interface Props {

  icon: keyof typeof Ionicons.glyphMap;

  title: string;

  description?: string;

  onPress?: () => void;

}


export default function LigneParametre({

  icon,

  title,

  description,

  onPress,

}: Props) {


  return (

    <TouchableOpacity

      activeOpacity={0.8}

      style={styles.container}

      onPress={onPress}

    >


      {/* Bloc gauche */}

      <View style={styles.left}>


        {/* icône */}

        <View >

          <Ionicons

            name={icon}

            size={22}

            color="#FFFFFF"

          />

        </View>



        {/* Textes */}

        <View style={styles.textContainer}>


          <Text style={styles.title}>

            {title}

          </Text>



          {

            

          }


        </View>


      </View>



      {/* Flèche */}

      <Ionicons

        name="chevron-forward"

        size={22}

        color="#93A2C8"

      />


    </TouchableOpacity>


  );

}



const styles = StyleSheet.create({


container:{


 height:55,

 paddingHorizontal:16,

 flexDirection:'row',

 alignItems:'center',

 justifyContent:'space-between',

 borderBottomWidth:0.5,

 borderBottomColor:'#26385E',


},



  left: {


    flexDirection: 'row',

    alignItems: 'center',


  },



  textContainer: {


    marginLeft: 14,


  },



  title: {


    color: '#FFFFFF',

    fontSize: 16,

    fontWeight: '600',


  },



  description: {


    color: '#9AA7C8',

    fontSize: 13,

    marginTop: 4,


  },


});