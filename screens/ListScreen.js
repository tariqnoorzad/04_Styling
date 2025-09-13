import { StatusBar } from "expo-status-bar";
import { Text, View, TouchableOpacity } from "react-native";
import { globalStyles } from "../styles/global";

export default function ListScreen() {
  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Liste med kort</Text>

      {/* Card 1 */}
      <View style={globalStyles.card}>
        <Text style={globalStyles.text}>
          Dette er et <Text style={globalStyles.highlight}>card</Text> i listen.
        </Text>
      </View>

      {/* Card 2 */}
      <View style={globalStyles.card}>
        <Text style={globalStyles.text}>Her kunne stå endnu et element 📋</Text>
      </View>

      {/* Knap */}
      <TouchableOpacity style={globalStyles.button}>
        <Text style={globalStyles.buttonText}>Tryk mig</Text>
      </TouchableOpacity>

      <StatusBar style="auto" />
    </View>
  );
}
