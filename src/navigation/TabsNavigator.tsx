import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

// Screens
import HomeScreen from "../screens/HomeScreen";
import SubscriptionsListScreen from "../screens/SubscriptionsListScreen";
import AddSubscriptionScreen from "../screens/AddSubscriptionScreen";

const Tab = createBottomTabNavigator();

export default function TabsNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: "#111" },
        tabBarActiveTintColor: "#fff",
        tabBarInactiveTintColor: "#888",
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Mis Suscripciones" component={SubscriptionsListScreen} />
      <Tab.Screen name="Agregar" component={AddSubscriptionScreen} />
    </Tab.Navigator>
  );
}
