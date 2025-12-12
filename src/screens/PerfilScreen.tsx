import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors } from "../theme/colors";
import { useAuth } from "../context/AuthContext";

export default function PerfilScreen() {
  const { user } = useAuth();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perfil</Text>

      <Text style={styles.info}>Email: {user?.email}</Text>
      <Text style={styles.info}>ID: {user?.id}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 20 },
  title: { color: colors.text, fontSize: 22, fontWeight: "800", marginBottom: 8 },
  info: { color: colors.muted, marginBottom: 6 },
});
