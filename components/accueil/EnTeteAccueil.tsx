import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from "@/hooks/useAuth";



export default function EnTeteAccueil(){

  

  const { user } = useAuth();


  return (

    <View style={styles.container}>

      {/* Partie gauche */}
      <View style={styles.leftContainer}>

        <Text style={styles.title}>
            SAFET-Y

        </Text>

        <Text style={styles.subtitle1}>
      Bonjour, {user?.firstName ?? "Utilisateur"} 👋
    
        </Text>
        

        <Text style={styles.subtitle2}>
          Tout est normal
          </Text>

      </View>

      {/* Bouton notification */}
      <TouchableOpacity
        activeOpacity={0.8}
        style={styles.notificationButton}
      >

        <Ionicons
          name="notifications-outline"
          size={28}
          color="#FFFFFF"
        />

        {/* Badge rouge */}
        <View style={styles.badge}>

          <Text style={styles.badgeText}>
            1
          </Text>

        </View>

      </TouchableOpacity>

    </View>

  );

}

const styles = StyleSheet.create({

  container: {

    flexDirection: 'row',

    justifyContent: 'space-between',

    alignItems: 'flex-start',

    marginBottom: 45,

  },

  leftContainer: {

    flex: 1,

  },

  title: {

    color: '#FFFFFF',

    fontSize: 22 ,

    fontWeight: '800',

    marginBottom: 15,

  },

  wave: {

    fontSize: 24,

  },

  subtitle1: {

    color: '#b3bcd4',

    fontSize: 18,

    lineHeight: 28,

    fontWeight:'700',

  },

    subtitle2: {

    color: '#9AA4BF',

    fontSize: 13,

    lineHeight: 28,

  },

  notificationButton: {

    width: 50,

    height: 50,

    borderRadius: 20,

    backgroundColor: 'rgba(52,72,126,0.30)',

    borderWidth: 1,

    borderColor: 'rgba(124,153,255,0.25)',

    justifyContent: 'center',

    alignItems: 'center',

  },

  badge: {

    position: 'absolute',

    top: 3,

    right: 4,

    width: 15,

    height: 17,

    borderRadius: 9,

    backgroundColor: '#FF3B30',

    justifyContent: 'center',

    alignItems: 'center',

  },

  badgeText: {

    color: '#FFFFFF',

    fontSize: 10,

    fontWeight: '700',

  },

});