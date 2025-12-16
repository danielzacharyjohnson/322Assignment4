import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

export default function ProfileScreen() {
  const params = useLocalSearchParams();

  let resource;

  if (typeof params.availableResources === 'string') {
    try {
      resource = JSON.parse(params.availableResources);
    } catch (e) {
      console.warn('Failed to parse availableResources:', e);
      resource = null;
    }
  } else {
    resource = params.availableResources ?? null;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Student Hub - Profile</Text>

      <Text style={styles.title}>{resource?.name ?? 'no name'}</Text>
      <Text style={styles.description}>
        {resource?.description ?? 'no description'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
    color: '#333',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
  },
});

