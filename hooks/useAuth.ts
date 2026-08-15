import { useContext } from "react";

import {
  AuthContext
} from "@/contexts/AuthContext";


/**
 * Hook personnalisé pour accéder
 * aux fonctions d'authentification
 */
export function useAuth() {


  const context =
    useContext(AuthContext);



  if (!context) {

    throw new Error(
      "useAuth doit être utilisé dans AuthProvider"
    );

  }


  return context;

}