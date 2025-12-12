import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useAuth } from "../context/AuthContext";
import { useSubscriptions } from "../context/SubscriptionContext";
import { colors } from "../theme/colors";

export default function AddSubscriptionScreen({ navigation }: any) {
  const { user } = useAuth();
  const { addSubscription } = useSubscriptions();

  const [service, setService] = useState("");
  const [price, setPrice] = useState("");
  const [renewalDate, setRenewalDate] = useState("");

  const handleSave = async () => {
    if (!user) return;

    await addSubscription({
      user_id: user.id,
      service,
      price: Number(price),
      renewal_date: renewalDate,
    });

    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Agregar Suscripción</Text>

      <Text style={styles.label}>Servicio</Text>
      <TextInput
        style={styles.input}
        value={service}
        onChangeText={setService}
        placeholder="Netflix, Disney+, etc"
      />

      <Text style={styles.label}>Precio</Text>
      <TextInput
        style={styles.input}
        value={price}
        keyboardType="numeric"
        onChangeText={setPrice}
        placeholder="Ej: 299"
      />

      <Text style={styles.label}>Fecha de renovación</Text>
      <TextInput
        style={styles.input}
        value={renewalDate}
        onChangeText={setRenewalDate}
        placeholder="YYYY-MM-DD"
      />

      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Guardar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: colors.background,
  },
  title: {
    color: colors.text,
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
  label: {
    color: colors.text,
    fontSize: 14,
    marginTop: 10,
  },
  input: {
    backgroundColor: colors.white,
    padding: 10,
    borderRadius: 8,
    marginTop: 5,
  },
  button: {
    backgroundColor: colors.primary,
    padding: 12,
    borderRadius: 8,
    marginTop: 25,
    alignItems: "center",
  },
  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "bold",
  },
});
