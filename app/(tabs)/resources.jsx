import React from "react";
import { View, Text, StyleSheet, FlatList, Pressable } from "react-native";
import { useRouter } from "expo-router";

const availableResources = [
  { id: "1", name: "Textbook", description: "Pass your exams with this comprehensive guide." },
  { id: "2", name: "Pencils", description: "High-quality pencils for all your writing needs." },
  { id: "3", name: "Paper", description: "Take notes with this high-quality paper." },
];

export default function ResourcesPage() {
  const router = useRouter();

  const goToProfile = (item) => {
    router.push({
      
      pathname: "/profile", 
      params: { availableResources: JSON.stringify(item) },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Resources Page</Text>

      <FlatList
        data={availableResources}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 16 }}
        renderItem={({ item }) => (
          <Pressable style={styles.card} onPress={() => goToProfile(item)}>
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.cardDesc}>{item.description}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#f8f8f8",
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 6,
  },
  cardDesc: {
       fontSize: 14,
    color: "#555",
  },
});