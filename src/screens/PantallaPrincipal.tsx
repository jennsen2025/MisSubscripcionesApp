import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import { colors } from "../theme/colors";

export default function PantallaPrincipal({ navigation }: any) {
  return (
    <View style={styles.container}>

      <Image
        source={require("../assets/logo.png.png")}
        style={styles.logo}
      />

      <Text style={styles.title}>Bienvenido a Mis Suscripciones</Text>

      <TouchableOpacity
        style={styles.btn}
        onPress={() => navigation.navigate("AddSubscription")}
      >
        <Text style={styles.btnText}>Agregar Nueva Suscripción</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: "center",
    alignItems: "center"
  },
  logo: { width: 140, height: 140, marginBottom: 20 },
  title: { color: colors.text, fontSize: 24, marginBottom: 20 },
  btn: {
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: 10
  },
  btnText: { color: colors.text }
});