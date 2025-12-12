import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { useSubscriptions } from "../context/SubscriptionContext";
import { colors } from "../theme/colors";

export default function MisSuscripcionesScreen() {
  const { subscriptions } = useSubscriptions();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mis Suscripciones</Text>

      <FlatList
        data={subscriptions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemTitle}>{item.service}</Text>
            <Text style={styles.itemSub}>Precio: ${item.price}</Text>
            <Text style={styles.itemDate}>Renovación: {item.renewal_date}</Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No tienes suscripciones aún.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 16 },
  title: { color: colors.text, fontSize: 22, fontWeight: "700", marginBottom: 12 },
  empty: { color: colors.muted },
  item: {
    backgroundColor: colors.card,
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  itemTitle: { color: colors.text, fontSize: 18, fontWeight: "700" },
  itemSub: { color: colors.muted },
  itemDate: { color: colors.muted, fontSize: 12 },
});
