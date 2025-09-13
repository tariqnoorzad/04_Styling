import { StatusBar } from "expo-status-bar";
import { Text, View, Image } from "react-native";
import { globalStyles } from "../styles/global";
import { useNavigation } from "@react-navigation/native";
import ButtonComponent from "../components/ButtonComponent"; // 👈 HUSK import
import TextInputComponent from "../components/TextInputComponent";
import PictureComponent from "../components/PictureComponent";

export default function ProfileScreen() {
  const navigation = useNavigation();

  return (
    <View style={globalStyles.container}>
      {/* Profilbillede */}
      <View style={globalStyles.myProfilePictureContainer}>
        <Image
          source={{ uri: "https://i.pravatar.cc/150?img=12" }}
          
          style={{
            width: 120,
            height: 120,
            borderRadius: 60,
            borderWidth: 3,
            borderColor: "tomato",
          }}
        />
      </View>

      {/* Profil info */}
      <View style={globalStyles.profileInfoContainer}>
        <PictureComponent uri="https://picsum.photos/300" />
        <Text style={globalStyles.title}>Profil</Text>
      <TextInputComponent label="Navn" placeholder="Skriv dit navn her..." />
         <TextInputComponent label="Email" placeholder="Indtast din email..." />


        <View style={globalStyles.box}>
          <Text style={globalStyles.text}>
            Velkommen, <Text style={globalStyles.highlight}>Tariq</Text> 👋
          </Text>
          
        </View>

        {/* Knapper med ButtonComponent */}
        <ButtonComponent
          title="Rediger profil"
          onPress={() => navigation.navigate("Edit Profile")}
          type="primary"
        />

        <ButtonComponent
          title="Log ud"
          onPress={() => alert("Du er logget ud")}
          type="secondary"
        />
      </View>

      <StatusBar style="auto" />
    </View>
  );
}
