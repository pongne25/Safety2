import React, { useEffect, useRef } from 'react';
import BoutonLocalisation from './BoutonLocalisation';
import BoutonPartager from './BoutonPartager';
import { Share, TouchableOpacity } from 'react-native';
import CarteInformations from './CarteInformations';


import {
  StyleSheet,
  View,
  Text,
} from 'react-native';

import MapView, {
  Marker,
  Circle,
  PROVIDER_GOOGLE,
  Region,
} from 'react-native-maps';

import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

/**
 * ==========================================================
 * CarteMap
 *
 * Affiche :
 * - La carte
 * - Le marqueur utilisateur
 * - Le cercle de précision GPS
 * ==========================================================
 */

interface Props {

  location: Location.LocationObject | null;

  adresse: Location.LocationGeocodedAddress | null;

}

export default function CarteMap({

  location,
  adresse,

}: Props) {

  const mapRef = useRef<MapView>(null);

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

  if (!location) return;

  mapRef.current?.animateToRegion({

    latitude: location.coords.latitude,

    longitude: location.coords.longitude,

    latitudeDelta: 0.005,

    longitudeDelta: 0.005,

  }, 800);

};

const partagerPosition = async () => {

  if (!location) return;

  const latitude = location.coords.latitude;
  const longitude = location.coords.longitude;

  const message =
`🚨 Ma position actuelle

Latitude : ${latitude}

Longitude : ${longitude}

https://maps.google.com/?q=${latitude},${longitude}`;

  await Share.share({
 
    message,

  });

};
  return (

    

  <View style={styles.container}> 


   <View style={styles.header}>
            <TouchableOpacity style={styles.headerIcon}
        onPress={() => router.back()}
        >
            <Ionicons
            name="arrow-back"
            size={30}
            color="white"
            />

        </TouchableOpacity>

        
                    <Text style={styles.headerText}>
                       Ma Position
                    </Text>

    </View>

    <MapView

      ref={mapRef}

      provider={PROVIDER_GOOGLE}

      style={styles.map}

      showsCompass={false}

      showsTraffic={false}

      showsBuildings

      showsUserLocation={false}

      initialRegion={{

        latitude: location.coords.latitude,

        longitude: location.coords.longitude,

        latitudeDelta: 0.005,

        longitudeDelta: 0.005,

      }}

    >

 


      {/* Cercle de précision */}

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

      {/* Marqueur */}

      <Marker

        coordinate={{

          latitude: location.coords.latitude,

          longitude: location.coords.longitude,

        }}

      >

        <View style={styles.marker} />

      </Marker>

    </MapView>

    <BoutonLocalisation

  onPress={centrerCarte}

/>

<BoutonPartager

  onPress={partagerPosition}

/>

<CarteInformations

  location={location}

  adresse={adresse}

/>

</View>
);


  

}

const styles = StyleSheet.create({

  map: {

    flex: 1,

  },

  marker: {

    width: 20,

    height: 20,

    borderRadius: 10,

    backgroundColor: '#2F80ED',

    borderWidth: 4,

    borderColor: '#FFFFFF',

  },

  container: {

  flex: 1,

},

  header:{

    backgroundColor:'#172543',
    
    opacity:0.9,

    width:375,

    height:115,

    paddingTop:50,

    position:'absolute',

    zIndex:10,

    padding:6,

  },
  headerIcon:{
    top:5,
  },

  headerText:{
    color:'white',

    textAlign:'center',

    alignItems:"center",

    fontWeight: '600',

    fontSize: 22,
    top:-10


  },

});