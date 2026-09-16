import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

/**
 * ==========================================================
 * Carte d'action.
 *
 * Cette carte est réutilisable.
 *
 * Exemples :
 * - Contacts
 * - Ma position
 * - Historique
 * - Paramètres
 * ==========================================================
 */

type Props = {

  /**
   * Nom de l'icône Ionicons
   */
  icon: keyof typeof Ionicons.glyphMap;

  /**
   * Titre affiché
   */
  title: string;

  /**
   * Titre 2
   */
  title2: string;

  /**
   * Couleur de l'icône
   */
  color: string;

  /**
   * Action lors du clic
   */
  onPress: () => void;

};

export default function CarteAction({

  icon,

  title,

  title2,

  color,

  onPress,

}: Props) {

  return (

    <TouchableOpacity

      activeOpacity={0.8}

      style={styles.card}

      onPress={onPress}

    >

      {/* Icône */}

      <View style={styles.iconContainer}>

        <Ionicons

          name={icon}

          size={30}

          color={color}

        />

      </View>



      {/* Titre */}

      <Text style={styles.title}>
        
        {title}

      </Text>

       <Text style={styles.title2}>
        
        {title2}

      </Text>

    </TouchableOpacity>

    

  );

}

const styles = StyleSheet.create({

  /**
   * Carte
   */
  card:{

    width:'33%',

    backgroundColor:'rgba(119, 147, 247, 0.06)',

    borderRadius:30,

    paddingVertical:10,

    paddingHorizontal:10,

    margin :5,

    borderWidth:1,

    borderColor:'#1C2942',

    shadowColor:'#000',

    shadowOpacity:0.25,

    shadowRadius:10,

    shadowOffset:{
        width:0,
        height:5,
    },

    elevation:8,
    

  },



  /**
   * Cercle de l'icône
   */
  iconContainer:{

    width:52,

    height:52,

    borderRadius:26,

    backgroundColor:'#162646',

    justifyContent:'center',

    alignItems:'center',

    marginBottom:20,

  },



  /**
   * Texte
   */
  title:{

    color:'#FFFFFF',

     marginTop:-10,

    fontSize:16,

    fontWeight:'600',

    textAlign:'center'

  },

  title2:{

    color:'#FFFFFF',

    fontSize:10,

    fontWeight:'600',

    textAlign:'center'


  },

});