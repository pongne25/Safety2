import { useEffect, useState } from 'react';
import * as Location from 'expo-location';

/**
 * ==========================================================
 * Hook de localisation GPS
 *
 * - Demande la permission GPS
 * - Récupère la position actuelle
 * - Récupère l'adresse (Reverse Geocoding)
 * - Met à jour la position en temps réel
 * ==========================================================
 */

export default function useLocation() {

  const [location, setLocation] =
    useState<Location.LocationObject | null>(null);

  const [adresse, setAdresse] =
    useState<Location.LocationGeocodedAddress | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState('');

  useEffect(() => {

    let subscription: Location.LocationSubscription;

    async function updateAddress(
      latitude: number,
      longitude: number,
    ) {

      try {

        const result =
          await Location.reverseGeocodeAsync({

            latitude,

            longitude,

          });

        if (result.length > 0) {

          setAdresse(result[0]);

        }

      } catch {

        console.log('Impossible de récupérer l’adresse.');

      }

    }

    async function startLocation() {

      try {

        const { status } =
          await Location.requestForegroundPermissionsAsync();

        if (status !== 'granted') {

          setError("Permission GPS refusée.");

          setLoading(false);

          return;

        }

        const current =
          await Location.getCurrentPositionAsync({

            accuracy: Location.Accuracy.High,

          });

        setLocation(current);

        await updateAddress(

          current.coords.latitude,

          current.coords.longitude,

        );

        subscription =
          await Location.watchPositionAsync(

            {

              accuracy: Location.Accuracy.High,

              distanceInterval: 5,

              timeInterval: 3000,

            },

            async (newLocation) => {

              setLocation(newLocation);

              await updateAddress(

                newLocation.coords.latitude,

                newLocation.coords.longitude,

              );

            }

          );

      } catch {

        setError(

          "Impossible d'obtenir votre position."

        );

      } finally {

        setLoading(false);

      }

    }

    startLocation();

    return () => {

      subscription?.remove();

    };

  }, []);

  return {

    location,

    adresse,

    loading,

    error,

  };

}