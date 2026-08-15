import { SafeAreaView, StyleSheet } from 'react-native';

import ContactList from '@/components/contact/ContactList';
import ScreenContainer from '@/components/ScreenContainer';

/**
 * Écran principal des contacts d'urgence.
 *
 * Il ne contient que la liste des contacts.
 * Le titre et le bouton "+" sont gérés
 * directement dans ContactList.
 */
export default function ContactsScreen() {
  return (
    <ScreenContainer>

    <SafeAreaView style={styles.container}>
      <ContactList />
    </SafeAreaView>
    
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  /**
   * Le SafeAreaView occupe tout l'écran.
   */
  container: {
    flex:1,
  },
});