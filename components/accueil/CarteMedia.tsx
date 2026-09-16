import { View, Text, StyleSheet, Pressable, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import CameraCapture from "@/app/media/CameraCapture";
import AudioCapture from "@/app/media/AudioCapture";
import VideoCapture from "@/app/media/VideoCapture";
import ContactSOSModal, {
  SOSContact,} from "../fonctionsSOS/ContactSOSmodal";

import { useAuth } from "@/hooks/useAuth";
import { obtenirOuCreerConversation } from "@/services/messagerie/obtenirOuCreerConversation";
import { envoyerMessage } from "@/services/messagerie/envoyerMessage";
import { obtenirUtilisateurParTelephone } from "@/services/messagerie/obtenirUtilisateurParTelephone";

  export default function CarteMedia({
  onPhotoPress,
  contacts,
}: {
  onPhotoPress: () => void;
  contacts: SOSContact[];
}) {

  const { user } = useAuth();
  const [selectedContact, setSelectedContact] =
  useState<SOSContact | null>(null);

  const [cameraVisible, setCameraVisible] = useState(false);
  const [audioVisible, setAudioVisible] = useState(false);
  const [videoVisible, setVideoVisible] = useState(false);
  const [contactModalVisible, setContactModalVisible] = useState(false); 

  type MediaAction = "camera" | "audio" | "video";
const [selectedAction, setSelectedAction] =
  useState<MediaAction | null>(null);

const handleCameraPress = () => {
  setSelectedAction("camera");
  setContactModalVisible(true);
};
const handleAudioPress = () => {
  setSelectedAction("audio");
  setContactModalVisible(true);
};

const handleVideoPress = () => {
  setSelectedAction("video");
  setContactModalVisible(true);
};

const handleMediaContactSelect = (contact: SOSContact) => {
  console.log("Contact sélectionné :", contact);
  setSelectedContact(contact); // save kontak la


  // Fè modal contact la fèmen
  setContactModalVisible(false);

  // Lanse action itilizatè a te chwazi a
  if (selectedAction === "camera") {
    setCameraVisible(true);
  }

  if (selectedAction === "audio") {
    setAudioVisible(true);
  }

  if (selectedAction === "video") {
    setVideoVisible(true);
  }

  setSelectedAction(null);
};



const sendImageMessage = async (uri: string) => {
  if (!user || !selectedContact?.phone) return;

  try {
    const utilisateur = await obtenirUtilisateurParTelephone(selectedContact.phone);

    if (!utilisateur) return;

    const chatId = await obtenirOuCreerConversation(
      user.uid,
      utilisateur.uid,
      selectedContact.fullName
    );

    await envoyerMessage(
      chatId,
      user.uid,
      utilisateur.uid,
      "",
      "image",
      uri
    );
  } catch (error) {
    console.log(error);
  }
};

const sendAudioMessage = async (uri: string) => {
  if (!user || !selectedContact?.phone) return;

  try {
    const utilisateur = await obtenirUtilisateurParTelephone(
      selectedContact.phone
    );

    if (!utilisateur) return;

    const chatId = await obtenirOuCreerConversation(
      user.uid,
      utilisateur.uid,
      selectedContact.fullName
    );

    await envoyerMessage(
      chatId,
      user.uid,
      utilisateur.uid,
      "",
      "audio",
      uri
    );
  } catch (error) {
    console.log("Erreur envoi audio :", error);
  }
};

  return (
    <View style={styles.card}>
      <TouchableOpacity 
      style={styles.item}
        onPress={handleCameraPress}
        >
        <View style={styles.iconContainer}>
          <Ionicons name="camera" size={24} color="#b9c7d4" />
        </View>
 
      </TouchableOpacity>


      <TouchableOpacity style={styles.item}
        onPress={handleAudioPress}
      >
        <View style={styles.iconContainer}>
          <Ionicons name="mic" size={24} color="#b9c7d4" />
        </View>
        
      </TouchableOpacity>



      <TouchableOpacity style={styles.item}
        onPress={handleVideoPress}
      >
        <View style={styles.iconContainer}>
          <Ionicons name="videocam" size={24} color="#b9c7d4" />
        </View>
       
      </TouchableOpacity>


      <ContactSOSModal
  visible={contactModalVisible}
  contacts={contacts}
  onClose={() => {
    setContactModalVisible(false);
    setSelectedAction(null);
  }}
  onSelect={handleMediaContactSelect}
/>

<CameraCapture
  visible={cameraVisible}
  onClose={() => setCameraVisible(false)}
  onCapture={sendImageMessage}
/>

<AudioCapture
  visible={audioVisible}
  onClose={() => setAudioVisible(false)}
  onCapture={sendAudioMessage}
/>

<VideoCapture
  visible={videoVisible}
  onClose={() => setVideoVisible(false)}
/>

</View>
    
    
  );

}

const styles = StyleSheet.create({
  card: {
    backgroundColor:'#121f49',
    borderRadius: 22,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    marginBottom: 5,
    
  },

  item: {
    alignItems: "center",
    flex: 1,
  },

  iconContainer: {
    width: 40,
    height: 40,
    backgroundColor:'#121f49',

     borderColor:'rgba(73, 151, 214, 0.06)',

    shadowColor:'#010614', 

    shadowOpacity:0.55,

    shadowRadius:7,

    shadowOffset:{
        width:1,
        height:1,
    },

    elevation:6,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 5,


  },


});