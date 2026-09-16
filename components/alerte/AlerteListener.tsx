import { useEffect } from "react";

import { router } from "expo-router";

import { getAuth } from "firebase/auth";

import { ecouterAlertes } from "@/services/alerte/ecouterAlerte";

export default function AlertListener() {

  useEffect(() => {

    const user = getAuth().currentUser;

    if (!user) return;

    const unsubscribe = ecouterAlertes(

      user.uid,

      (alertId) => {

        router.replace({

          pathname: "/alerte/reception",

          params: { alertId },
      
        });

        console.log("🚨 Nouvelle alerte :", alertId);


      }

    );

    return unsubscribe;

  }, []);

  return null;
}