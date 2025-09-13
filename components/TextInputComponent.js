import React, { useState } from "react";
import { TextInput, View, Text } from "react-native";
import { globalStyles } from "../styles/global";

export default function TextInputComponent({ placeholder, label }) {
  const [value, setValue] = useState("");

  return (
    <View style={globalStyles.inputContainer}>
      {/* Label */}
      {label && <Text style={globalStyles.inpLabel}>{label}</Text>}

      {/* Tekstfelt */}
      <TextInput
        style={globalStyles.textInput}
        placeholder={placeholder}
        value={value}
        onChangeText={setValue}
        placeholderTextColor="#aaa"
      />
    </View>
  );
}
