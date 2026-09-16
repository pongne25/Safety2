import React from "react";
import { FlatList } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import CarteHistorique from "./CarteHistorique";

export interface HistoriqueItem {
  id: string;

  type: "SOS";

  direction: "sent" | "received";

  icon: keyof typeof Ionicons.glyphMap;

  iconColor: string;

  iconBackground: string;

  title: string;

  date: string;

  description: string;

  status: "pending" | "viewed" | "closed";
}

interface Props {
  data: HistoriqueItem[];

  onPressItem?: (
    item: HistoriqueItem
  ) => void;
}

export default function ListeHistorique({
  data,
  onPressItem,
}: Props) {
  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        paddingBottom: 120,
      }}
      renderItem={({ item }) => (
        <CarteHistorique
          icon={item.icon}
          iconColor={item.iconColor}
          iconBackground={item.iconBackground}
          title={item.title}
          date={item.date}
          description={item.description}
          status={item.status}
          direction={item.direction}
          onPress={() =>
            onPressItem?.(item)
          }
        />
      )}
    />
  );
}