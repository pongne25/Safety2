import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  Dimensions,
  StatusBar,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { router, Stack } from "expo-router";

const { width, height } = Dimensions.get("window");

export default function WelcomeScreen() {
return (
  <>
    <Stack.Screen
      options={{
        headerShown: false,
      }}
    />

    <View style={styles.container}>

      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />

      <ImageBackground
        source={require("../../assets/images/safety-welcome-bg.png")}
        style={styles.background}
        resizeMode="cover"
      >

        {/* DARK GRADIENT OVERLAY */}

        <LinearGradient
          colors={[
            "rgba(121, 160, 252, 0.18)",
            "rgba(30, 45, 100, 0.28)",
            "rgba(5, 5, 5, 0.76)",
            "rgba(5, 7, 17, 0.98)",
          ]}
          locations={[0, 0.32, 0.65, 1]}
          style={StyleSheet.absoluteFillObject}
        />

        {/* MAIN CONTENT */}

        <View style={styles.content}>

          {/* LOGO */}

          <View style={styles.logoSection}>

            <View >
              <Ionicons
                name="shield-checkmark" //plus tard le logo de safety
                size={40}
                color="#fcf9f9"
              />
            </View>

            

          </View>


          {/* TITLE */}

          <View style={styles.introduction}>

            <Text style={styles.title}>
              Bienvenue sur SAFETY
            </Text>

            <Text style={styles.description}>
              Votre sécurité, notre priorité.
              {"\n"}
            Restez connecté et alerté où que vous soyez, avec safety.
            </Text>

          </View>


          {/* BUTTONS */}

          <View style={styles.actions}>

            <TouchableOpacity
              activeOpacity={0.85}
              style={styles.registerButton}
              onPress={() => router.push("/(auth)/login")}
            >
              <Text style={styles.registerText}>
                Se connecter
              </Text>

              <Ionicons
                name="arrow-forward"
                size={21}
                color="#FFFFFF"
              />
            </TouchableOpacity>


            <TouchableOpacity
              activeOpacity={0.85}
              style={styles.loginButton}
              onPress={() => router.push("/(auth)/login")}
            >
              <Text style={styles.loginText}>
                S'inscrire
              </Text>
            </TouchableOpacity>

          </View>


          {/* CONDITIONS */}

          <View style={styles.terms}>

            <Text style={styles.termsText}>
              En utilisant cette application, vous acceptez
            </Text>

            <TouchableOpacity activeOpacity={0.7}>
              <Text style={styles.termsLink}>
                nos Conditions générales d'utilisation.
              </Text>
            </TouchableOpacity>

          </View>

        </View>

      </ImageBackground>

    </View>
  </>
);
}


/* ============================================================
   STYLES
============================================================ */

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#1f2335",

  },

  background: {
    flex: 1,
    width: "100%",
    height: "45%"
  },

  content: {
    flex: 1,
    width: "100%",

    paddingHorizontal: 25,

    /*
      On utilise des positions proportionnelles
      pour rester proche du screenshot Proton.
    */
    position: "relative",
  },


  /* ==========================================================
     LOGO
  ========================================================== */

  logoSection: {
    position: "absolute",

    top: height * 0.155,

    left: 0,
    right: 0,

    alignItems: "center",
  },

//   logoBox: {
//     width: 76,
//     height: 76,

//     borderRadius: 22,

//     alignItems: "center",
//     justifyContent: "center",

//     backgroundColor: "#FFFFFF",

//     borderWidth: 1,
//     borderColor: "rgba(255,255,255,0.9)",

//     shadowColor: "#38BFFF",
//     shadowOffset: {
//       width: 0,
//       height: 5,
//     },
//     shadowOpacity: 0.35,
//     shadowRadius: 18,

//     elevation: 12,
//   },

//   logoText: {
//     marginTop: 10,

//     fontSize: 16,

//     fontWeight: "800",

//     letterSpacing: 3.5,

//     color: "#FFFFFF",
//   },


  /* ==========================================================
     INTRODUCTION
  ========================================================== */

  introduction: {
    position: "absolute",

    top: height * 0.435,

    left: 25,
    right: 25,

    alignItems: "center",
  },

  title: {
    color: "#FFFFFF",

    fontSize: 30,

    lineHeight: 35,

    fontWeight: "800",

    textAlign: "center",

    letterSpacing: -0.8,

    marginBottom: 10,
  },

  description: {
    color: "rgba(255,255,255,0.72)",

    fontSize: 16,

    lineHeight: 26,

    fontWeight: "300",

    textAlign: "center",

    maxWidth: 370,
  },


  /* ==========================================================
     ACTION BUTTONS
  ========================================================== */

  actions: {
    position: "absolute",

    top: height * 0.590,

    left: 25,
    right: 25,
  },


  /* -------------------------
     REGISTER
  ------------------------- */

  registerButton: {

        height: 50,

    borderRadius: 18,

    marginTop: 35,

    justifyContent: 'center',

    alignItems: 'center',

    backgroundColor: '#3257d1',

    shadowColor: '#693CFF',

    shadowOffset: {
      width: 0,
      height: 5,
    },

    shadowOpacity: 0.35,

    shadowRadius: 12,

    elevation: 8,
    opacity:0.9,

    width: "100%",

    flexDirection: "row",

    gap: 10,

    marginBottom: 13,

  },
  

  registerText: {
    color: "#FFFFFF",

    fontSize: 18,

    fontWeight: "600",
  },


  /* -------------------------
     LOGIN
  ------------------------- */

  loginButton: {
    width: "100%",

    height: 50,

    borderRadius: 14,

    backgroundColor: "rgba(255,255,255,0.13)",

    borderWidth: 1,

    borderColor: "rgba(255,255,255,0.07)",

    alignItems: "center",

    justifyContent: "center",
  },

  loginText: {
    color: "#FFFFFF",

    fontSize: 18,

    fontWeight: "500",
  },


  /* ==========================================================
     TERMS
  ========================================================== */

  terms: {
    position: "absolute",

    top: height * 0.79,

    left: 25,
    right: 25,

    alignItems: "center",
  },

  termsText: {
    color: "rgba(255,255,255,0.52)",

    fontSize: 12.5,

    lineHeight: 19,

    textAlign: "center",
  },

  termsLink: {
    color: "#3e71d1",

    fontSize: 12.5,

    lineHeight: 19,

    fontWeight: "500",

    textAlign: "center",

    marginTop: 1,
  },

});