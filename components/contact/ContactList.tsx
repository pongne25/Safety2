import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { TextInput } from 'react-native';

import { router } from 'expo-router';

import ContactCard from './ContactCard';
import { useContacts } from '@/hooks/useContact';
import { Ionicons } from '@expo/vector-icons';

import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "@/firebase/config";

/**
 * Liste des contacts d'urgence.
 *
 * Le titre et le bouton "+" font partie
 * de la FlatList afin que tout reste
 * correctement aligné lors du scroll.
 */
export default function ContactList() {
  const { contacts } = useContacts();

  const [emergencyContacts, setEmergencyContacts] = useState<any[]>([]);

useEffect(() => {
  const unsubscribe = onSnapshot(
    collection(db, "contactUrgence"),
    (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setEmergencyContacts(data);
    }
  );

  return unsubscribe;
}, []);


  return (
    <View>
          

      <View>

        {/* ==========================
            Ligne Titre + Bouton
        ========================== */}

        <View style={styles.header}>

          <View>

            <Text style={styles.title}>
              Contacts
            </Text>

            <Text style={styles.subtitle}>
              {contacts.length} personne{contacts.length > 1 ? 's' : ''} ajouté
            </Text>

          </View>

          <TouchableOpacity
            style={styles.addButton}
            onPress={() => router.push('/contacts/add')}
          >

            <Ionicons
              name="add"
              size={28}
              color="white"
            />

          </TouchableOpacity>

        </View>


        {/* ==========================
            Barre de recherche
        ========================== */}

        <View style={styles.searchBar}>

             
        <Ionicons
            name="search-outline"
            size={20}
            color="#7C8AA8"
            paddingRight={8}
            
        />
          
          <TextInput
          
            placeholder="Rechercher un contact..."
          />
       

          {/* // <Text style={styles.searchPlaceholder}>
          //   Rechercher un contact...
          // </Text> 
           */}
        </View>

      </View>
      
    

      <FlatList
  data={contacts}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => <ContactCard contact={item} />}
  contentContainerStyle={styles.listContent}
 ListHeaderComponent={
  <>
    <Text style={styles.sectionTitle}>Contacts d'urgence</Text>

    {emergencyContacts.map((contact) => (
      <ContactCard
        key={contact.id}
        contact={contact}
        isEmergency
      />
    ))}

    <Text style={[styles.sectionTitle, { marginTop: 22 }]}>
      Mes contacts
    </Text>
  </>
}
  ListEmptyComponent={
    <Text style={styles.emptyText}>Aucun contact.</Text>
  }
  showsVerticalScrollIndicator={true}
/>

    </View>

  );
}

const styles = StyleSheet.create({

  /**
   * Marges de toute la liste.
   */
  listContent: {
    paddingTop: 1,
    paddingBottom: 250,
  },

  /**
   * Ligne contenant
   * le titre et le bouton.
   */
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
    
  },

  /**
   * Titre.
   */
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color:'white'

  },

  sectionTitle: {
  color: "#FFFFFF",
  fontSize: 18,
  fontWeight: "700",
  marginBottom: 12,
},
  
  addButton:{

  width:54,

  height:54,

  borderRadius:27,

  backgroundColor:'#3257d1',

  justifyContent:'center',

  alignItems:'center',

  shadowColor:'#5A63F6',

  shadowOpacity:0.5,

  shadowRadius:14,

  shadowOffset:{
    width:0,
    height:6,
  },

  elevation:10,

},

  /**
   * Icône "+".
   */
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
  },

  /**
   * Message si la liste est vide.
   */
  emptyText: {
    marginTop: 50,
    textAlign: 'center',
    color: 'white',
    fontWeight: 'bold',
    fontSize: 20,

  },

  subtitle: {

  color:'#8FA0C4',

  marginTop:4,

  fontSize:14,

},

searchBar:{

  height:46,

  marginTop:24,

  marginBottom:26,

  borderRadius:18,

  backgroundColor:'#18284B',

  flexDirection:'row',

  alignItems:'center',

  paddingHorizontal:15,

  marginHorizontal: 15,


},

searchPlaceholder:{

  color:'#7C8AA8',

  marginLeft:12,

  fontSize:15,

},


});