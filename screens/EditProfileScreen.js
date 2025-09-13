import { StatusBar } from "expo-status-bar";
import { Text, View } from "react-native";
import { globalStyles } from "../styles/global";

export default function EditProfileScreen() {
  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Rediger Profil</Text>
      <View style={globalStyles.box}>
        <Text style={globalStyles.text}>Her kan du ændre dine profiloplysninger ✍️</Text>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}
