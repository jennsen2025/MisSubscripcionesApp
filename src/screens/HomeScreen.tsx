import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function HomeScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mis Suscripciones App</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("SubscriptionsList" as never)}
      >
        <Text style={styles.buttonText}>Ver Suscripciones</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("AddSubscription" as never)}
      >
        <Text style={styles.buttonText}>Agregar Nueva Suscripción</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 30,
  },
  button: {
    backgroundColor: "#222",
    padding: 15,
    borderRadius: 10,
    width: "80%",
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#444",
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 16,
  },
});
