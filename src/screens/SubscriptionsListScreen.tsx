// src/screens/SubscriptionListScreen.tsx
import React, { useEffect } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { useAuth } from "../context/AuthContext";
import { useSubscriptions } from "../context/SubscriptionContext";
import { colors } from "../theme/colors";

export default function SubscriptionListScreen({ navigation }: any) {
  const { user } = useAuth();
  const { subscriptions, fetchSubscriptions, deleteSubscription, loading } = useSubscriptions();

  useEffect(() => {
    // fetchSubscriptions no recibe argumentos (usa user desde el contexto)
    if (user) fetchSubscriptions();
  }, [user, fetchSubscriptions]);

  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      <Text style={styles.service}>{item.service}</Text>
      <Text style={styles.price}>L. {item.price}</Text>
      <Text style={styles.date}>Renueva: {item.renewal_date}</Text>

      <TouchableOpacity
        style={styles.deleteBtn}
        onPress={() => deleteSubscription(item.id)}
      >
        <Text style={styles.deleteText}>Eliminar</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mis Suscripciones</Text>

      {loading ? (
        <Text style={styles.loading}>Cargando...</Text>
      ) : (
        <FlatList
          data={subscriptions}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={subscriptions.length === 0 ? styles.emptyContainer : undefined}
        />
      )}

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate("AddSubscription")}
      >
        <Text style={styles.addButtonText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 15,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: colors.text,
    marginBottom: 10,
  },
  loading: {
    color: colors.text,
    marginTop: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  /* Card */
  card: {
    backgroundColor: colors.card,
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  service: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.text,
  },
  price: {
    fontSize: 16,
    color: colors.primary,
    marginTop: 5,
  },
  date: {
    fontSize: 14,
    marginTop: 5,
    color: colors.text,
  },

  /* Delete button */
  deleteBtn: {
    backgroundColor: colors.danger,
    padding: 8,
    borderRadius: 8,
    marginTop: 10,
    alignItems: "center",
  },
  deleteText: {
    color: colors.text,
    fontWeight: "bold",
  },

  /* Floating add button */
  addButton: {
    position: "absolute",
    bottom: 20,
    right: 20,
    backgroundColor: colors.primary,
    width: 55,
    height: 55,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  addButtonText: {
    fontSize: 28,
    color: colors.text,
  },
}) as any; // casteo a any para evitar errores de TS sobre propiedades del style
