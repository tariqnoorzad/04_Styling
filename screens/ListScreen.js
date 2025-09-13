import { StatusBar } from "expo-status-bar";
import { Text, View, TouchableOpacity, Image } from "react-native";
import { globalStyles } from "../styles/global";

export default function ListScreen() {
  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Liste med kort</Text>

      {/* Eksempel på et listeelement */}
      <View style={globalStyles.itemContainer}>
        {/* Billede */}
        <View style={globalStyles.pictureContainer}>
          <Image
            source={{ uri: "https://placekitten.com/100/100" }}
            style={{ width: 60, height: 60, borderRadius: 30 }}
          />
        </View>

        {/* Info */}
        <View style={globalStyles.infoContainer}>
          <Text style={globalStyles.itemText}>Tariq Noorzad</Text>
          <Text style={globalStyles.text}>Studerende på CBS 📚</Text>
        </View>
      </View>

      {/* Knapper */}
      <View style={globalStyles.contactContainer}>
        <TouchableOpacity style={globalStyles.button}>
          <Text style={globalStyles.buttonText}>Send besked</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[globalStyles.button, { backgroundColor: "green" }]}
        >
          <Text style={globalStyles.buttonText}>Tilføj ven</Text>
        </TouchableOpacity>
      </View>

      <StatusBar style="auto" />
    </View>
  );
}
