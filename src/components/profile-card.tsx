import { StyleSheet, Text, View } from "react-native";

interface ProfileCardProps {
  name: string;
  role: string;
  age: string;
}

export default function ProfileCard({ name, role, age }: ProfileCardProps) {
  return (
    <View>
      <Text style={[styles.titleStyle, styles.txt]}>
        Hi, I am {name}, and my age is {age} years old
      </Text>
      <Text style={[styles.descStyle, styles.txt]}>I am a {role}</Text>
      <Text style={[styles.descStyle, styles.txt]}>
        having an experience at mobile development. using frameworks like
        Flutter, React-Native and Jetpack Compose in Android development.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  txt: {
    textAlign: "center",
  },
  titleStyle: {
    fontSize: 20,
    fontWeight: "bold",
    margin: 16,
  },
  descStyle: {
    fontSize: 18,
    fontWeight: "400",
  },
});
