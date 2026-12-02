import ProfileCard from "@/components/profile-card";
import { StyleSheet, View } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <ProfileCard
        name="Talaat Mohamed"
        role="Mobile Developer"
        age="25"
      ></ProfileCard>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "lightcyan",
    // alignItems: "center",
    justifyContent: "center",
  },
});
