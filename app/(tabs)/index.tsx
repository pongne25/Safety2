import { ScrollView, StyleSheet, View  } from 'react-native';

import ScreenContainer from '@/components/ScreenContainer';

import EnTeteAccueil from '@/components/accueil/EnTeteAccueil';
import BoutonSOS from '@/components/accueil/BoutonSOS';
import CarteMedia from '@/components/accueil/CarteMedia';
import CarteAction from '@/components/accueil/CarteAction';
import IndicateurPagination from '@/components/accueil/IndicateurPagination';
import { router } from 'expo-router';
import { useAuth } from "@/hooks/useAuth";
import { useContacts } from "@/hooks/useContact";
import { useState } from 'react';
import AppareilModal from '@/components/appareilConnecté/appareilModal';
import { Image
  
 } from 'react-native';
export default function AccueilScreen() {
  const { user } = useAuth();
const { contacts } = useContacts();

const [appareilModalVisible, setAppareilModalVisible] = useState(false);

//   const lancerPhoto = () => {
//   ouvrirSelectionContact((contact) => {
//     setContactPhoto(contact);
//     setCameraVisible(true);
//   });
// };

{/* <CarteMedia onPhotoPress={lancerPhoto} /> */}

  return (

    <ScreenContainer>

      <View
        style={styles.container}
      >

      <EnTeteAccueil />

        <BoutonSOS />

      <CarteMedia
        onPhotoPress={() => {}}
        contacts={contacts}
      />

        <View style={styles.actionsContainer}>

          <CarteAction
            icon="information-circle-sharp"
            title="Info"
            title2="informations"
            color="#6793f1"
             onPress={() => router.push('./info/info/')}
          />

          <CarteAction
            icon="location"
            title="Position"
            title2="bbbb"

            color="#0faf7f"

             onPress={() => router.push('./position/position/')}
          />

          <CarteAction
            icon="watch"
            title="appareil"
            title2="connecté"
            color="#c59b41"
             onPress={() => setAppareilModalVisible(true)}
          />

        </View>

        <IndicateurPagination

          currentIndex={0}

      />
    </View>

  <AppareilModal
    visible={appareilModalVisible}
    onClose={() => setAppareilModalVisible(false)}
  />

    </ScreenContainer>
  );

}

const styles = StyleSheet.create({

  container:{
    paddingBottom:40,

    flexGrow:1,

  },

  actionsContainer:{

  flexDirection:'row',
  justifyContent:'center',

  width:'100%',

},



});