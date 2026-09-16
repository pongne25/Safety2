import React, { useEffect, useMemo, useState } from "react";
import { View, StyleSheet } from "react-native";

import ScreenContainer from "@/components/ScreenContainer";
import HeaderHistorique from "@/components/historique/HeaderHistorique";
import FiltreHistorique from "@/components/historique/FiltreHistorique";
import ListeHistorique, {
  HistoriqueItem,
} from "@/components/historique/ListeHistorique";

import { useAuth } from "@/hooks/useAuth";
import {
  obtenirHistoriqueAlertes,
  HistoriqueAlerte,
} from "@/services/historique/obtenirHistoriqueAlertes";

export default function HistoriqueScreen() {
  const [filtre, setFiltre] = useState("Toutes");
  const [alertes, setAlertes] = useState<HistoriqueAlerte[]>([]);

  const { user } = useAuth();

  useEffect(() => {
    if (!user?.uid) return;

    const unsubscribe = obtenirHistoriqueAlertes(
      user.uid,
      setAlertes
    );

    return unsubscribe;
  }, [user?.uid]);

  const historiques: HistoriqueItem[] = useMemo(() => {
    return alertes.map((alerte) => ({
      id: alerte.id,
      type: "SOS",
      direction: alerte.direction,

      icon:
        alerte.direction === "sent"
          ? "arrow-up"
          : "arrow-down",

      iconColor: "#FFFFFF",

      iconBackground:
        alerte.direction === "sent"
          ? "#E5485B"
          : "#3A82F7",

      title:
        alerte.direction === "sent"
          ? alerte.receiverName || "Alerte envoyée"
          : alerte.senderName || "Alerte reçue",

      date: alerte.createdAt
        ? `${alerte.createdAt.toLocaleDateString()} • ${alerte.createdAt.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}`
        : "Date inconnue",

      description:
        alerte.direction === "sent"
          ? `Vers ${alerte.receiverName}`
          : `De ${alerte.senderName}`,

      status: alerte.status,
    }));
  }, [alertes]);

  const dataFiltree =
    filtre === "Toutes"
      ? historiques
      : historiques.filter(
          (item) => item.type === filtre
        );

  return (
    <ScreenContainer>
      <View style={styles.container}>

        <HeaderHistorique total={historiques.length} />

        <FiltreHistorique
          selected={filtre}
          onSelect={setFiltre}
        />

        <ListeHistorique
          data={dataFiltree}
        />

      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});