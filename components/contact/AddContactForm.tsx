import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Switch,
  Alert,
  ActivityIndicator,
} from 'react-native';

import { router } from 'expo-router';

import { useContacts } from '@/hooks/useContact';
import { Contact } from '@/types/contact';
import ScreenContainer from '@/components/ScreenContainer';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { ScrollView } from 'react-native';




/**
 * Formulaire d'ajout d'un contact d'urgence.
 *
 * Fonctionnalités :
 * - Gestion des champs avec useState
 * - Validation des données
 * - Création d'un objet Contact
 * - Enregistrement via ContactContext
 */


export default function AddContactForm() {

  /**
   * Récupération de la fonction addContact
   * depuis notre ContactContext.
   */
  const { addContact } = useContacts();
  


  // ============================
  // Etats des champs du formulaire
  // ============================

  const [fullName, setFullName] = useState('');

  const [phone, setPhone] = useState('');

  const [email, setEmail] = useState('');

  const [relationship, setRelationship] = useState('');
  // Liste des choix pour la relation du contact
  const relationshipOptions = [
    'Famille',
    'Ami',
    'Autre...',
  ];
  const [showRelationshipList, setShowRelationshipList] = useState(false);

  const [priority, setPriority] = useState('1');

  const [receiveAlerts, setReceiveAlerts] = useState(true);

  const [photoURL, setPhotoURL] = useState('');


  /**
   * Etat pour éviter plusieurs clics
   * sur le bouton Ajouter.
   */
  const [loading, setLoading] = useState(false);



  // ============================
  // Etats des messages d'erreurs
  // ============================


  const [errors, setErrors] = useState({
    fullName: '',
    phone: '',
    email: '',
    relationship: '',
    priority: '',
  });

/**
 * Nettoie et valide un numéro Haïti.
 *
 * Format attendu:
 * +509 XX XX XX XX
 * ou
 * XX XX XX XX
 */
function validateHaitiPhone(phone: string) {

  // Retirer espaces et caractères spéciaux
  const cleanPhone = phone
    .replace(/\s/g, '')
    .replace(/\-/g, '');


  // Retirer le préfixe +509 si présent
  const numberWithoutCountryCode =
    cleanPhone.startsWith('+509')
      ? cleanPhone.substring(4)
      : cleanPhone.startsWith('509')
        ? cleanPhone.substring(3)
        : cleanPhone;


  // Vérifier qu'il reste exactement 8 chiffres
  const phoneRegex = /^[0-9]{8}$/;


  return phoneRegex.test(numberWithoutCountryCode);

}
  /**
   * Vérifie si le formulaire est valide.
   *
   * Retourne true si tout est correct.
   */
  function validateForm() {


    let valid = true;


    const newErrors = {
      fullName: '',
      phone: '',
      email: '',
      relationship: '',
      priority: '',
    };


    // Nom obligatoire
    if (!fullName.trim()) {

      newErrors.fullName =
        'Le nom complet est obligatoire.';

      valid = false;
    }



    // Relation obligatoire
    if (!relationship.trim()) {

      newErrors.relationship =
        'Veuillez préciser la relation.';

      valid = false;
    }



    // Téléphone obligatoire

// Validation téléphone Haïti

if (!phone.trim()) {

  newErrors.phone =
    'Le numéro de téléphone est obligatoire.';

  valid = false;


} else if (!validateHaitiPhone(phone)) {


  newErrors.phone =
    'Numéro invalide. Exemple : 37 12 34 56';

  valid = false;

}


    // Validation email uniquement s'il existe

    if (email.trim()) {


      const emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


      if (!emailRegex.test(email)) {

        newErrors.email =
          'Adresse email invalide.';

        valid = false;

      }

    }



    // Validation priorité

    const priorityNumber =
      Number(priority);


    if (
      !priorityNumber ||
      priorityNumber < 1 ||
      priorityNumber > 5
    ) {

      newErrors.priority =
        'La priorité doit être entre 1 et 5.';

      valid = false;

    }



    setErrors(newErrors);


    return valid;

  }




  /**
   * Fonction appelée quand
   * l'utilisateur clique sur Ajouter.
   */
  async function handleAddContact() {


    // Vérification formulaire
    if (!validateForm()) {
      return;
    }



    try {


      setLoading(true);



      /**
       * Création du contact.
       *
       * Plus tard :
       * ownerId viendra de Firebase Auth.
       * createdAt viendra de Firestore.
       */

      const newContact: Contact = {


        id: Date.now().toString(),

        ownerId: 'temp-user',

        fullName: fullName.trim(),

        phone: phone.trim(),

        email: email.trim(),

        relationship: relationship.trim(),

        priority: Number(priority),

        photoURL,

        receiveAlerts,

        createdAt: new Date(),

      };



      // Sauvegarde dans Context

      addContact(newContact);



      Alert.alert(
        'Succès',
        'Contact enregistré.',
        [
          {
            text: 'OK',
            onPress: () => router.back(),
          }
        ]
      );



    } catch (error) {


      Alert.alert(
        'Erreur',
        'Impossible d’enregistrer le contact.'
      );


    } finally {

      setLoading(false);

    }

  }




  return (

    <ScreenContainer>
   <ScrollView
     showsVerticalScrollIndicator={false}
     contentContainerStyle={styles.content}
   > 

   {/* Bouton retour */}

   <TouchableOpacity style={styles.backButton}
   onPress={() => router.back()}
   >

     <Ionicons
       name="arrow-back"
       size={26}
       color="white"
     />

   </TouchableOpacity>


{/* Icône */}

   <View style={styles.iconContainer}>

     <LinearGradient
      colors={['#4A6DFF', '#6F3DFF']}
      style={styles.iconGradient}
    >

      <Ionicons
        name="person-add"
        size={34}
        color="white"
      />

    </LinearGradient>

  </View>


   {/* Titres */}

   <Text style={styles.title}>
     Ajouter un contact
   </Text>

   <Text style={styles.subtitle}>
     Enregistrez un nouveau contact
   </Text>


   {/* Nom */}

   <Text style={styles.label}>Nom complet *</Text>

   <TextInput
    style={styles.input}
    value={fullName}
    onChangeText={setFullName}
    placeholder="Ex : Jean Dupont"
    placeholderTextColor="#7E8DAE"
  />

      {
        errors.fullName ?
        <Text style={styles.error}>
          {errors.fullName}
        </Text>
        :
        null
      }


   {/* Téléphone */}

   <Text style={styles.label}>
     Téléphone *
   </Text>

   <View style={styles.phoneContainer}>

     <Text style={styles.countryCode}>
       +509
     </Text>

     <TextInput
      style={styles.phoneInput}
      value={phone}
      onChangeText={setPhone}
      keyboardType="phone-pad"
      placeholder="32 45 6789"
      placeholderTextColor="#7E8DAE"
    />

  </View>

      {
        errors.phone ?
        <Text style={styles.error}>
          {errors.phone}
        </Text>
        :
        null
      }



   {/* Email */}

   <Text style={styles.label}>
     Email (optionnel)
   </Text>

   <TextInput
    style={styles.input}
    value={email}
    onChangeText={setEmail}
    placeholder="exemple@email.com"
    placeholderTextColor="#7E8DAE"
  />



      {
        errors.email ?
        <Text style={styles.error}>
          {errors.email}
        </Text>
        :
        null
      }



   {/* Relation */}

   <Text style={styles.label}>
     Relation *
   </Text>

   <TouchableOpacity
    style={styles.input}
    onPress={() =>
      setShowRelationshipList(
        !showRelationshipList
      )
    }
  >

    <Text style={styles.inputText}>
      {relationship || "Ex : Frère, Mère, Ami..."}
    </Text>

  </TouchableOpacity>




{
  showRelationshipList && (

    <View style={styles.dropdown}>

      {
        relationshipOptions.map((item) => (

          <TouchableOpacity
            key={item}
            style={styles.option}
            onPress={() => {

              setRelationship(item);

              setShowRelationshipList(false);

            }}
          >

            <Text>
              {item}
            </Text>

          </TouchableOpacity>

        ))
      }

    </View>

  )
}

  {
    errors.relationship ?
    <Text style={styles.error}>
      {errors.relationship}
    </Text>
    :
    null
  }


   <Text style={styles.label}>
     Priorité
   </Text>

   <View style={styles.priorityRow}>

     {[1,2,3].map((item)=>(

      <TouchableOpacity
        key={item}
        style={[
          styles.priorityButton,
          priority == String(item)
          && styles.priorityActive
        ]}
        onPress={()=>setPriority(String(item))}
      >

        <Text
          style={[
            styles.priorityText,
            priority == String(item)
            && styles.priorityActiveText
          ]}
        >
          {item}
        </Text>

      </TouchableOpacity>
     ))}
   </View>


      {
        errors.priority ?
        <Text style={styles.error}>
          {errors.priority}
        </Text>
        :
        null
      }



   {/* Switch */}

   <View style={styles.switchCard}>

     <Text style={styles.switchLabel}>
       Recevoir les alertes
     </Text>

     <Switch
      value={receiveAlerts}
      onValueChange={setReceiveAlerts}
    />

  </View>



   {/* Bouton */}

   <TouchableOpacity
    onPress={handleAddContact}
    disabled={loading}
  >

    <LinearGradient
      colors={['#3D6BFF','#7B3FFF']}
      style={styles.button}
    >

      {

        loading

        ?

        <ActivityIndicator color="white"/>

        :

        <Text style={styles.buttonText}>
          Enregistrer
        </Text>

      }

    </LinearGradient>

  </TouchableOpacity>



        </ScrollView>
    </ScreenContainer>

  );

}



 const styles = StyleSheet.create({

  backButton:{

    position:'absolute',

    top:45,

    left:5,

    zIndex:10,

    padding:6,

  },



  iconContainer:{

    alignItems:'center',

    marginTop:65,

  },



  iconGradient:{

    width:90,

    height:90,

    borderRadius:28,

    justifyContent:'center',

    alignItems:'center',

    shadowColor:'#4D6CFF',

    shadowOpacity:0.6,

    shadowRadius:16,

    shadowOffset:{
      width:0,
      height:6,
    },

    elevation:12,

  },



  title:{

    marginTop:20,

    textAlign:'center',

    color:'white',

    fontSize:30,

    fontWeight:'700',

  },



  subtitle:{

    textAlign:'center',

    color:'#9BA8C7',

    marginTop:8,

    marginBottom:28,

    fontSize:15,

  },

  content: {
  paddingHorizontal: 20,
  paddingTop: 20,
  paddingBottom: 40,
  flexGrow:1,
},


  label:{

    color:'#B7C4E2',

    fontSize:14,

    marginBottom:8,

    marginLeft:4,

  },



  input:{

    height:58,

    borderRadius:18,

    backgroundColor:'#16213E',

    borderWidth:1,

    borderColor:'rgba(255,255,255,0.04)',

    color:'white',

    paddingHorizontal:18,

    marginBottom:18,

    justifyContent:'center',

    shadowColor:'#000',

    shadowOpacity:0.25,

    shadowRadius:8,

    shadowOffset:{
      width:0,
      height:4,
    },

  },



  inputText:{

    color:'#7E8DAE',

    fontSize:13,

  },

  dropdown: {
  borderWidth: 1,
  borderColor: '#0c0e13',
  borderRadius: 10,
  marginBottom: 10,
  backgroundColor: 'white',
  },


  phoneContainer:{

    flexDirection:'row',

    alignItems:'center',

    height:58,

    borderRadius:18,

    backgroundColor:'#16213E',

    borderWidth:1,

    borderColor:'rgba(255,255,255,0.04)',

    paddingHorizontal:18,

    marginBottom:18,

  },



  countryCode:{

    color:'white',

    fontWeight:'700',

    fontSize:16,

    marginRight:16,

  },



  phoneInput:{

    flex:1,

    color:'white',

    fontSize:16,

  },



  priorityRow:{

    flexDirection:'row',

    justifyContent:'space-between',

    marginBottom:22,

  },



  priorityButton:{

    flex:1,

    height:46,

    marginHorizontal:4,

    borderRadius:14,

    backgroundColor:'#16213E',

    justifyContent:'center',

    alignItems:'center',

    borderWidth:1,

    borderColor:'rgba(255,255,255,0.05)',

  },



  priorityActive:{

    backgroundColor:'#4D6CFF',

  },



  priorityText:{

    color:'#9BA8C7',

    fontWeight:'700',

  },



  priorityActiveText:{

    color:'white',

  },



  switchCard:{

    flexDirection:'row',

    justifyContent:'space-between',

    alignItems:'center',

    height:58,

    borderRadius:18,

    backgroundColor:'#16213E',

    paddingHorizontal:18,

    marginBottom:28,

    borderWidth:1,

    borderColor:'rgba(255,255,255,0.04)',

  },



  switchLabel:{

    color:'white',

    fontSize:15,

    fontWeight:'600',

  },



  button:{

    height:58,

    borderRadius:18,

    justifyContent:'center',

    alignItems:'center',

    marginBottom:25,

    shadowColor:'#5A63F6',

    shadowOpacity:0.6,

    shadowRadius:16,

    shadowOffset:{
      width:0,
      height:6,
    },

    elevation:12,

  },



  buttonText:{

    color:'white',

    fontWeight:'700',

    fontSize:18,

  },



  error:{

    color:'#FF6B6B',

    marginTop:-12,

    marginBottom:12,

    marginLeft:4,

    fontSize:12,

  },


  option:{

    padding:16,

    borderBottomWidth:1,

    borderBottomColor:'rgba(255,255,255,0.05)',

  },

});
