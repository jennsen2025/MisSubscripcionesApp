// src/screens/ServiceRegistryScreen.tsx
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors } from "../theme/colors";

export default function ServiceRegistryScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Registrar Servicio</Text>
      <Text style={styles.info}>Formulario para agregar/editar suscripciones (placeholder).</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 20 },
  title: { color: colors.text, fontSize: 20, fontWeight: "800", marginBottom: 8 },
  info: { color: colors.muted },
});
