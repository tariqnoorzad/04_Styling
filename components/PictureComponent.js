import React from "react";
import { Image, View } from "react-native";
import { globalStyles } from "../styles/global";

export default function PictureComponent({ uri }) {
  return (
    <View style={globalStyles.pictureContainer}>
      <Image
        source={{ uri }}
        style={globalStyles.picture}
        resizeMode="cover"
      />
    </View>
  );
}
