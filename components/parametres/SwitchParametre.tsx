import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  Switch,
} from 'react-native';


/**
 * ==========================================================
 * SwitchParametre
 *
 * Ligne paramètre avec interrupteur ON/OFF
 *
 * Exemple :
 *
 * Mode sombre              [ ON ]
 *
 * ==========================================================
 */


interface Props {

  title: string;

  description?: string;

  value: boolean;

  onChange: (value:boolean)=>void;

}



export default function SwitchParametre({

  title,

  description,

  value,

  onChange,

}: Props) {


  return (

    <View style={styles.container}>


      {/* Texte */}

      <View style={styles.textContainer}>


        <Text style={styles.title}>

          {title}

        </Text>



        {

          description &&

          (

            <Text style={styles.description}>

              {description}

            </Text>

          )

        }


      </View>



      {/* Switch */}

      <Switch

        value={value}

        onValueChange={onChange}

        trackColor={{

          false:'#3A4768',

          true:'#2F80FF',

        }}

        thumbColor="#FFFFFF"

      />


    </View>

  );

}



const styles = StyleSheet.create({


  container:{


    height:72,

    backgroundColor:'#172543',

    borderRadius:18,

    paddingHorizontal:16,

    flexDirection:'row',

    justifyContent:'space-between',

    alignItems:'center',

    marginBottom:14,


  },


  textContainer:{


    flex:1,

    marginRight:15,


  },


  title:{


    color:'#FFFFFF',

    fontSize:16,

    fontWeight:'600',


  },


  description:{


    color:'#9AA7C8',

    fontSize:13,

    marginTop:4,


  },


});