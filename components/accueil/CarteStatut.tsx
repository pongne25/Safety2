import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

/**
 * ==========================================================
 * Carte affichant le statut actuel de l'utilisateur.
 *
 * Cette carte affichera plus tard :
 * - Etat de sécurité
 * - GPS
 * - Détection de chute
 * - Dernière synchronisation
 * ==========================================================
 */

export default function CarteStatut() {

  return (

    <View style={styles.card}>

      {/* Icône */}
      <View style={styles.iconContainer}>

        <Ionicons
          name="shield-checkmark"
          size={34}
          color="#53E08B"
        />

      </View>



      {/* Informations */}

      <View style={styles.info}>


        <Text style={styles.title}>
          Statut actuel
          
        </Text>


        <Text style={styles.status}>
          Aucun danger détecté
        </Text>


        <Text style={styles.description}>
          Position en temps réel active
        </Text>


      </View>


    </View>

  );

}
 
const styles = StyleSheet.create({

  /**
   * Carte principale
   */

  card:{

    backgroundColor:'#rgba(119, 147, 247, 0.06)',
    borderRadius:22,

    padding:8,

    flexDirection:'row',

    alignItems:'center',

    marginBottom:5,

    borderWidth:1,

    borderColor:'#1C2942',

    shadowColor:'#000',

    shadowOpacity:0.30,

    shadowRadius:12,

    shadowOffset:{
        width:0,
        height:6,
    },


    elevation:8,

  },
  /**
   * Cercle de l'icône
   */

  iconContainer:{

    width:50,

    height:50,

    borderRadius:25,

    backgroundColor:'#253f32',

    justifyContent:'center',

    alignItems:'center',

    marginRight:16,

  },



  /**
   * Zone texte
   */
  info:{

    flex:1,

  },



  /**
   * Petit titre
   */
  title:{

    color:'#8F9BB3',

    fontSize:12,

    marginBottom:6,

  },



  /**
   * Etat
   */
  status:{

    color:'#FFFFFF',

    fontSize:16,

    fontWeight:'700',

    marginBottom:5,

  },



  /**
   * Description
   */
  description:{

    color:'#FFFFFF',

    fontSize:13,

  },

});