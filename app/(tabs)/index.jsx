import { View, Text, Button, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import React from "react";

export default function HomeScreen() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Student Hub - Home Page</Text>

      {/* <Text>Home page for student hub app</Text> */}

      <Button 
        style={styles.button}
        title="Go to Details"
        onPress={() => {
          router.push("../detail");
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  button: {
    marginTop: 60,
    paddingTop: 20,
  },
});
