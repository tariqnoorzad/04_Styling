import React from "react";
import { Pressable, Text } from "react-native";
import { globalStyles } from "../styles/global";

export default function ButtonComponent({ title, onPress, type = "primary" }) {
  const btnStyle =
    type === "secondary" ? globalStyles.secondaryBtn : globalStyles.primaryBtn;
  const textStyle =
    type === "secondary"
      ? globalStyles.secondaryBtnText
      : globalStyles.primaryBtnText;

  return (
    <Pressable
      style={({ pressed }) => [
        btnStyle,
        { backgroundColor: pressed ? btnStyle.pressedColor : btnStyle.defaultColor },
      ]}
      onPress={onPress}
    >
      <Text style={textStyle}>{title}</Text>
    </Pressable>
  );
}
