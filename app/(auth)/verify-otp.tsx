// import React, { useState } from "react";

// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   Alert
// } from "react-native";

// import { verifyOtp } from "@/services/auth/verifyOtp";

// import { router } from "expo-router";



// export default function VerifyOtpScreen() {


//   const [code, setCode] =
//     useState("");

//   const [loading, setLoading] =
//     useState(false);



//   async function handleVerify(){


//     try {


//       setLoading(true);


//       const verified =
//         await verifyOtp({
//           code
//         });



//       if(verified){

//         router.replace("/");

//       }



//     } catch(error:any){


//       Alert.alert(
//         "Erreur",
//         error.message
//       );


//     } finally {


//       setLoading(false);


//     }

//   }



//   return (

//     <View style={styles.container}>


//       <Text style={styles.title}>
//         Vérification OTP
//       </Text>


//       <Text style={styles.subtitle}>
//         Entrez le code reçu par SMS
//       </Text>



//       <TextInput

//         style={styles.input}

//         placeholder="000000"

//         keyboardType="number-pad"

//         maxLength={6}

//         value={code}

//         onChangeText={setCode}

//       />



//       <TouchableOpacity

//         style={styles.button}

//         onPress={handleVerify}

//         disabled={loading}

//       >

//         <Text style={styles.buttonText}>

//           {loading
//             ? "Vérification..."
//             : "Valider"}

//         </Text>


//       </TouchableOpacity>


//     </View>

//   );

// }



// const styles = StyleSheet.create({

// container:{
//   flex:1,
//   justifyContent:"center",
//   padding:20,
//   backgroundColor:'white'
// },


// title:{
//   fontSize:28,
//   fontWeight:"bold",
//   marginBottom:10
// },


// subtitle:{
//   marginBottom:30,
//   color:"#666"
// },


// input:{
//   borderWidth:1,
//   borderColor:"#ccc",
//   padding:15,
//   borderRadius:10,
//   textAlign:"center",
//   fontSize:22,
//   letterSpacing:8,
//   marginBottom:20
// },


// button:{
//   backgroundColor:"#2563EB",
//   padding:15,
//   borderRadius:10,
//   alignItems:"center"
// },


// buttonText:{
//   color:"white",
//   fontWeight:"bold"
// }

// });