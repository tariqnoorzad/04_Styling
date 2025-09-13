import { StyleSheet } from "react-native";

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    alignItems: "center",
    justifyContent: "flex-start",
    padding: 20,
  },

  // --- TextInput ---
  inputContainer: {
    width: "90%",
    marginVertical: 10,
  },

  // Label til tekstfelt
  inpLabel: {
    fontSize: 14,
    color: "#555",        // neutral farve
    marginBottom: 6,      // luft mellem label og input
    fontWeight: "500",    // lidt markeret men ikke for tung
  },

  // Selve tekstfeltet
  textInput: {
    height: 50,                 // større for bedre usability
    width: "100%",              // fylder hele container
    borderColor: "#ccc",        // lys grå kant
    borderWidth: 1,
    borderRadius: 10,           // rundede hjørner
    backgroundColor: "#fff",    // kontrast til baggrunden
    paddingLeft: 12,            // luft til venstre
    fontSize: 16,
    color: "#333",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },

  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingVertical: 12,
    paddingLeft: 15, // giver luft til teksten
    fontSize: 16,
    color: "#333",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },

  // --- Picture ---
  pictureContainer: {
    marginVertical: 20,
    alignItems: "center",
  },

  picture: {
    width: 150,
    height: 150,
    borderRadius: 20,       // afrundede hjørner
    borderWidth: 2,         // tynd kant
    borderColor: "#ddd",    // lys grå kant
    shadowColor: "#000",    // ekstra pop-effekt
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,           // Android skygge
  },

  // Profil-billede container
  myProfilePictureContainer: { 
    flex: 5,                      // giver mere højde
    width: "100%",
    justifyContent: "center",     // centrer vertikalt
    alignItems: "center",         // centrer horisontalt
  },

  // Profil-info container
  profileInfoContainer: { 
    flex: 7, 
    width: "100%",
    justifyContent: "space-evenly",  // fordeler indhold jævnt
    alignItems: "center",            // centrer horisontalt
    paddingTop: 20,
    paddingBottom: 20,
  },

  // Knap-container
  saveButtonContainer: { 
    flex: 2,                        // lidt mere plads end før
    width: "100%",
    justifyContent: "center",       // centrer vertikalt
    alignItems: "center",           // centrer horisontalt
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
  },

  text: {
    fontSize: 16,
    color: "#555",
  },

  highlight: {
    color: "tomato",
    fontWeight: "bold",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    marginVertical: 10,
    width: "90%",
    // Shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
    // Border
    borderWidth: 1,
    borderColor: "#ddd",
  },

  box: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    marginVertical: 15,
    // Shadow
    shadowColor: "tomato",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
    // Border
    borderWidth: 2,
    borderColor: "tomato",
    alignItems: "center",
  },

  primaryBtn: {
    defaultColor: "tomato",
    pressedColor: "#FFCCCC",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 50,
    paddingVertical: 12,
    paddingHorizontal: 24,
    margin: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5, // Android shadow
  },

   primaryBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    fontFamily: "System", // evt. udskift med custom font
  },

  // Secondary Button (outline)
  secondaryBtn: {
    defaultColor: "#fff",
    pressedColor: "#FFEEEE",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 50,
    paddingVertical: 12,
    paddingHorizontal: 24,
    margin: 10,
    borderWidth: 2,
    borderColor: "tomato",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },

  secondaryBtnText: {
    color: "tomato",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    fontFamily: "System",
  },

  button: {
    backgroundColor: "tomato",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginTop: 10,
    // Shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
    // Border
    borderWidth: 1,
    borderColor: "#c0392b",
    width: "60%",
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  itemContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginVertical: 8,
    width: "95%",
    // Shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 3,
    // Border
    borderWidth: 1,
    borderColor: "#bbb",
  },

  infoContainer: {
    flex: 2,
    justifyContent: "center",
    marginLeft: 10,
  },

  pictureContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  contactContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 10,
    width: "100%",
  },

  itemText: {
    fontSize: 16,
    fontWeight: "500",
    color: "#333",
  },
});
