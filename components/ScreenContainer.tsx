import React from "react";
import {
  StatusBar,
  View,
  StyleSheet,
  ViewStyle,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,

} from "react-native-safe-area-context";

import {
  spacing,
  colors,
} from "@/utils/theme";


interface ScreenContainerProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

export default function ScreenContainer({ 
  children,
  style,
}: ScreenContainerProps) {

  const insets = useSafeAreaInsets(); 

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={["top", "left", "right"]}
    >
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />

      <View style={[styles.container, style]}>
        {children}
      </View>

    
    </SafeAreaView>

  );
}


const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },

  container: {
    flex: 1,
    backgroundColor: colors.background,

    paddingHorizontal: spacing.lg,

    paddingBottom: spacing.md,

    paddingTop: 20,
  },
});