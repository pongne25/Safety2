
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router, Stack } from "expo-router";
import { Image } from "react-native";

export default function AboutScreen() {
  return (
    <>
      <Stack.Screen
        options={{
          headerShown: false,
        }}
      />
    <LinearGradient
      colors={["#050816", "#08152E", "#0A1735", "#040812"]}
      style={styles.container}
    >
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Ionicons
            name="arrow-back"
            size={26}
            color="#FFFFFF"
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          À propos
        </Text>

        <View style={styles.headerSpace} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* LOGO */}
        <View style={styles.logoContainer}>
        <Image
              source={require("@/assets/images/logoSafety.png")}
              style={styles.logoHeader}
            />

          {/* <Text style={styles.appName}>
            Safety
          </Text> */}

          <Text style={styles.tagline}>
            Votre sécurité, notre priorité.
          </Text>
        </View>

        {/* VERSION */}
        <View style={styles.versionContainer}>
          <Text style={styles.versionLabel}>
            Version
          </Text>

          <Text style={styles.version}>
            1.0.0
          </Text>
        </View>

        {/* À PROPOS */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            À PROPOS DE L'APPLICATION
          </Text>

          <View style={styles.card}>
            <Ionicons
              name="shield-checkmark-outline"
              size={25}
              color="#4DA3FF"
              style={styles.cardIcon}
            />

            <Text style={styles.description}>
              Safety est une application de sécurité
              personnelle conçue pour vous aider à
              réagir rapidement en cas d'urgence.
              {"\n\n"}
              Elle permet notamment de déclencher
              une alerte, partager votre position et
              contacter rapidement les personnes
              importantes pour vous.
            </Text>
          </View>
        </View>

        {/* FONCTIONNALITÉS */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            FONCTIONNALITÉS
          </Text>

          <View style={styles.card}>
            <Feature
              icon="alert-circle-outline"
              title="Alerte SOS"
              description="Déclenchez rapidement une alerte en cas de danger."
            />

            <Feature
              icon="location-outline"
              title="Localisation GPS"
              description="Partagez votre position avec vos contacts d'urgence."
            />

            <Feature
              icon="people-outline"
              title="Contacts d'urgence"
              description="Gérez les personnes à contacter en cas d'urgence."
            />

            <Feature
              icon="notifications-outline"
              title="Notifications"
              description="Recevez les informations importantes liées à votre sécurité."
            />

            <Feature
              icon="medical-outline"
              title="Informations médicales"
              description="Conservez les informations importantes pouvant être utiles en cas d'urgence."
            />

            <Feature
              icon="time-outline"
              title="Historique des alertes"
              description="Consultez vos anciennes alertes et événements de sécurité."
            />
          </View>
        </View>

        {/* CONFIDENTIALITÉ */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            SÉCURITÉ ET CONFIDENTIALITÉ
          </Text>

          <View style={styles.card}>
            <Ionicons
              name="lock-closed-outline"
              size={25}
              color="#4DA3FF"
              style={styles.cardIcon}
            />

            <Text style={styles.description}>
              Safety accorde une grande importance
              à la confidentialité et à la protection
              de vos données.
              {"\n\n"}
              Vos informations sont utilisées pour
              fournir les fonctionnalités de sécurité
              de l'application et améliorer votre
              expérience.
            </Text>
          </View>
        </View>

        {/* LIENS */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            INFORMATIONS
          </Text>

          <MenuItem
            icon="document-text-outline"
            title="Conditions d'utilisation"
            onPress={() => {}}
          />

          <MenuItem
            icon="shield-outline"
            title="Politique de confidentialité"
            onPress={() => {}}
          />

          <MenuItem
            icon="mail-outline"
            title="Nous contacter"
            onPress={() => {}}
          />
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>

            <Image
              source={require("@/assets/images/logoS.png")}
              style={styles.logoCircle}
            />
          

          <Text style={styles.footerText}>
            Safety
          </Text>

          <Text style={styles.copyright}>
            © 2026 Safety. Tous droits réservés.
          </Text>
        </View>
      </ScrollView>
    </LinearGradient>

    </>

  );
}

/* =========================================================
   FEATURE COMPONENT
========================================================= */

function Feature({
  icon,
  title,
  description,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
}) {
  return (
    <View style={styles.feature}>
      <View style={styles.featureIcon}>
        <Ionicons
          name={icon}
          size={23}
          color="#4DA3FF"
        />
      </View>

      <View style={styles.featureContent}>
        <Text style={styles.featureTitle}>
          {title}
        </Text>

        <Text style={styles.featureDescription}>
          {description}
        </Text>
      </View>
    </View>
  );
}

/* =========================================================
   MENU ITEM
========================================================= */

function MenuItem({
  icon,
  title,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      style={styles.menuItem}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.menuLeft}>
        <View style={styles.menuIcon}>
          <Ionicons
            name={icon}
            size={22}
            color="#4DA3FF"
          />
        </View>

        <Text style={styles.menuTitle}>
          {title}
        </Text>
      </View>

      <Ionicons
        name="chevron-forward"
        size={20}
        color="#718096"
      />
    </TouchableOpacity>
  );
}

/* =========================================================
   STYLES
========================================================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop:40,
  },

  header: {
    height: 65,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.08)",
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: "center",
    alignItems: "center",
  },

  headerTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
  },

  headerSpace: {
    width: 200,
  },

  scrollContent: {
    paddingHorizontal: 18,
    paddingBottom: 40,
  },

  logoContainer: {
    alignItems: "center",
    paddingBottom: 22,
  },

  logoHeader: {
    width: 370,
    height: 150,
    // borderRadius: 90,
    borderTopWidth:0.5,
    borderColor: "rgba(255,255,255,0.07)",
    backgroundColor: "#1677D2",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#f2f7fc",
    shadowOpacity: 0.35,
    shadowRadius: 15,
    shadowOffset: {
      width: 0,
      height: 5,
    },
    elevation: 8,
  },

  appName: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "800",
    marginTop: 15,
  },

  tagline: {
    color: "#8FA8C7",
    fontSize: 14,
    marginTop: 5,
  },

  versionContainer: {
    alignItems: "center",
    marginBottom: 25,
  },

  versionLabel: {
    color: "#718096",
    fontSize: 12,
  },

  version: {
    color: "#AFC5DE",
    fontSize: 13,
    marginTop: 2,
  },

  section: {
    marginBottom: 25,
  },

  sectionTitle: {
    color: "#718096",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1,
    marginBottom: 10,
    marginLeft: 4,
  },

  card: {
    backgroundColor: "rgba(255,255,255,0.055)",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.07)",
  },

  cardIcon: {
    marginBottom: 10,
  },

  description: {
    color: "#B9C7D8",
    fontSize: 14,
    lineHeight: 22,
  },

  feature: {
    flexDirection: "row",
    marginBottom: 20,
  },

  featureIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: "rgba(77,163,255,0.10)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 13,
  },

  featureContent: {
    flex: 1,
  },

  featureTitle: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 4,
  },

  featureDescription: {
    color: "#8FA8C7",
    fontSize: 13,
    lineHeight: 19,
  },

  menuItem: {
    minHeight: 62,
    backgroundColor: "rgba(255,255,255,0.045)",
    borderRadius: 15,
    marginBottom: 8,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
  },

  menuLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "rgba(77,163,255,0.10)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 13,
  },

  menuTitle: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "500",
  },

  footer: {
    alignItems: "center",
    paddingTop: 15,
    paddingBottom: 10,
  },

  
  logoCircle: {
    width: 60,
    height: 50,
    borderRadius: 30,
    borderTopWidth:0.5,
    borderColor: "rgba(255,255,255,0.07)",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#f2f7fc",
    shadowOpacity: 0.35,
    shadowRadius: 15,
    shadowOffset: {
      width: 0,
      height: 5,
    },
    elevation: 8,
  },


  footerText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
    marginTop: 2,
  },

  copyright: {
    color: "#5F7187",
    fontSize: 11,
    marginTop: 6,
  },
});

