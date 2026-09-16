import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface Props {
  text: string;
  isMe: boolean;
}

export default function BulleMessage({ text, isMe }: Props) {
  return (
    <View
      style={[
        styles.bubble,
        isMe ? styles.myBubble : styles.contactBubble,
      ]}
    >
      <Text
        style={[
          styles.text,
          isMe ? styles.myText : styles.contactText,
        ]}
      >
        {text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    maxWidth: "78%",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 18,
    marginBottom: 8,
  },
  myBubble: {
    alignSelf: "flex-end",
    backgroundColor: "#2563EB",
    borderBottomRightRadius: 4,
  },
  contactBubble: {
    alignSelf: "flex-start",
    backgroundColor: "#FFFFFF",
    borderBottomLeftRadius: 4,
  },
  text: {
    fontSize: 15,
    lineHeight: 20,
  },
  myText: {
    color: "#FFFFFF",
  },
  contactText: {
    color: "#111827",
  },
});