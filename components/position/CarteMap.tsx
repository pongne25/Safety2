import React, { useEffect, useRef, useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  Share,
  TouchableOpacity,
  Linking,
} from "react-native";

import MapView, {
  Marker,
  Circle,
  Region,
} from "react-native-maps";

import * as Location from "expo-location";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

import BoutonLocalisation from "./BoutonLocalisation";
import BoutonPartager from "./BoutonPartager";
import CarteInformations from "./CarteInformations";

interface Props {
  location: Location.LocationObject | null;
  adresse: Location.LocationGeocodedAddress | null;
}

export default function CarteMap({
  location,
  adresse,
}: Props) {
  const mapRef = useRef<MapView>(null);

  const [mapType, setMapType] = useState<
    "standard" | "satellite" | "hybrid"
  >("standard");

  useEffect(() => {
    if (!location) return;

    const region: Region = {
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
      latitudeDelta: 0.005,
      longitudeDelta: 0.005,
    };

    mapRef.current?.animateToRegion(region, 1000);
  }, [location]);

  if (!location) {
    return <View style={styles.map} />;
  }

  const centrerCarte = () => {
    mapRef.current?.animateToRegion(
      {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        latitudeDelta: 0.005,
        longitudeDelta: 0.005,
      },
      800
    );
  };

  const partagerPosition = async () => {
    const latitude = location.coords.latitude;
    const longitude = location.coords.longitude;

    const message = `🚨 Ma position actuelle

Latitude : ${latitude}

Longitude : ${longitude}

https://maps.google.com/?q=${latitude},${longitude}`;

    await Share.share({ message });
  };

  const ouvrirGoogleMaps = () => {
    const lat = location.coords.latitude;
    const lng = location.coords.longitude;

    Linking.openURL(
      `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`
    );
  };

  const changerTypeCarte = () => {
    if (mapType === "standard") {
      setMapType("satellite");
    } else if (mapType === "satellite") {
      setMapType("hybrid");
    } else {
      setMapType("standard");
    }
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerIcon}
          onPress={() => router.back()}
        >
          <Ionicons
            name="arrow-back"
            size={28}
            color="white"
          />
        </TouchableOpacity>

        <Text style={styles.headerText}>
          Ma Position
        </Text>

        <View style={{ width: 28 }} />
      </View>

      {/* CARTE */}

      <MapView
        ref={mapRef}
        style={styles.map}
        mapType={mapType}
        initialRegion={{
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
          latitudeDelta: 0.005,
          longitudeDelta: 0.005,
        }}
        showsCompass
        showsScale
        showsTraffic
        showsBuildings
        showsIndoors
        toolbarEnabled
        zoomEnabled
        scrollEnabled
        rotateEnabled
        pitchEnabled
        showsMyLocationButton={false}
        showsUserLocation={false}
      >
        <Circle
          center={{
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
          }}
          radius={location.coords.accuracy ?? 20}
          strokeWidth={2}
          strokeColor="rgba(47,128,237,0.45)"
          fillColor="rgba(47,128,237,0.18)"
        />

        <Marker
          coordinate={{
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
          }}
        >
          <View style={styles.marker} />
        </Marker>
      </MapView>

      {/* BOUTON LAYERS */}

      <TouchableOpacity
        style={styles.layersButton}
        onPress={changerTypeCarte}
      >
        <Ionicons
          name="layers"
          size={22}
          color="white"
        />
      </TouchableOpacity>

      {/* BOUTON NAVIGATION */}

      <TouchableOpacity
        style={styles.navigateButton}
        onPress={ouvrirGoogleMaps}
      >
        <Ionicons
          name="navigate"
          size={22}
          color="white"
        />
      </TouchableOpacity>

      <BoutonLocalisation onPress={centrerCarte} />

      <BoutonPartager onPress={partagerPosition} />

      <CarteInformations
        location={location}
        adresse={adresse}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  map: {
    flex: 1,
  },

  marker: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#2F80ED",
    borderWidth: 4,
    borderColor: "#FFFFFF",
  },

  header: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,

    height: 105,

    backgroundColor: "rgba(23,37,67,0.92)",

    zIndex: 20,

    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",

    paddingHorizontal: 18,
    paddingBottom: 15,
  },

  headerIcon: {
    width: 32,
    alignItems: "flex-start",
  },

  headerText: {
    flex: 1,
    textAlign: "center",
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "700",
  },

  layersButton: {
    position: "absolute",
    top: 105,
    right: 15,

    width: 48,
    height: 48,

    borderRadius: 24,

    backgroundColor: "#172543",

    justifyContent: "center",
    alignItems: "center",

    elevation: 8,
  },

  navigateButton: {
    position: "absolute",
    top: 160,
    right: 15,

    width: 48,
    height: 48,

    borderRadius: 24,

    backgroundColor: "#176EFF",

    justifyContent: "center",
    alignItems: "center",

    elevation: 8,
  },
});