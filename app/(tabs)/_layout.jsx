import { View, Text } from "react-native";
import { Tabs, Stack } from "expo-router";
import React from 'react'

export default function TabsLayout() {
  return (
    <Tabs>
        <Tabs.Screen
            name="index"
            options={{
            title: "Home",
            tabBarLabel: "Home",
            }}
        />
        <Tabs.Screen
            name="resources"
            options={{
            title: "Resources",
            tabBarLabel: "Resources",
            }}
        />
        <Tabs.Screen
            name="profile"
            options={{
            title: "Profile",
            tabBarLabel: "Profile",
            }}
        />
        
    </Tabs>
  )
}