import { ScrollView, StyleSheet, View  } from 'react-native';

import ScreenContainer from '@/components/ScreenContainer';

import EnTeteAccueil from '@/components/accueil/EnTeteAccueil';
import BoutonSOS from '@/components/accueil/BoutonSOS';
import CarteStatut from '@/components/accueil/CarteStatut';
import CarteAction from '@/components/accueil/CarteAction';
import IndicateurPagination from '@/components/accueil/IndicateurPagination';
import { router } from 'expo-router';
import { useAuth } from "@/hooks/useAuth";


/**
 * ============================================================
 * Page d'accueil principale.
 */
export default function AccueilScreen() {
  const { user } = useAuth();
  return (

    <ScreenContainer>

      <View
        style={styles.container}
      >

        {/* En-tête */}
      <EnTeteAccueil />

        <BoutonSOS />

        {/* Carte statut actuel */}
        <CarteStatut />

        {/* Cartes d'actions */}
        {/* Cartes d'actions */}
        <View style={styles.actionsContainer}>

          <CarteAction
            icon="people"
            title="Contacts"
            title2="bbbb"
            color="#809cf7"
             onPress={() => router.push('./contact/')}
          />

          <CarteAction
            icon="location"
            title="Position"
            title2="bbbb"

            color="#0faf7f"

             onPress={() => router.push('./contacts/position/')}
          />

          <CarteAction
            icon="time"
            title="Historique"
            title2="bbbb"
            color="#dfb04b"
             onPress={() => router.push('./historique/')}
          />

        </View>

        {/* Indicateur de pagination */}
        <IndicateurPagination

          currentIndex={0}


      />


    </View>

    </ScreenContainer>
  );

}

const styles = StyleSheet.create({

  container:{

    paddingHorizontal:22,

    paddingTop:65,

    paddingBottom:40,

    flexGrow:1,

  },

  actionsContainer:{

  flexDirection:'row',
  justifyContent:'center',

  width:'100%',

},



});