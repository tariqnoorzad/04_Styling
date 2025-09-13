import { StatusBar } from "expo-status-bar";
import { Text, View, TouchableOpacity } from "react-native";
import { globalStyles } from "../styles/global";
import { useNavigation } from "@react-navigation/native";


export default function ProfileScreen() {
  const navigation = useNavigation();

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Profil</Text>

      <View style={globalStyles.box}>
        <Text style={globalStyles.text}>Velkommen, <Text style={globalStyles.highlight}>Tariq</Text> 👋</Text>
      </View>

      <TouchableOpacity 
        style={globalStyles.button} 
        onPress={() => navigation.navigate("Edit Profile")}
      >
        <Text style={globalStyles.buttonText}>Rediger profil</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[globalStyles.button, { backgroundColor: "red" }]}>
        <Text style={globalStyles.buttonText}>Log ud</Text>
      </TouchableOpacity>

      <StatusBar style="auto" />
    </View>
  );
}
