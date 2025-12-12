import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { useAuth } from "../context/AuthContext";

export default function RegisterScreen({ navigation }: any) {
  const { register } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleRegister = async () => {
    try {
      await register(email, password);
      setMsg("Cuenta creada correctamente");
    } catch (error: any) {
      setMsg(error.message);
    }
  };

  return (
    <View style={{ flex: 1, padding: 20, backgroundColor: "#111" }}>
      <Text style={{ color: "#fff", fontSize: 24, marginBottom: 20 }}>
        Crear Cuenta
      </Text>

      <TextInput
        placeholder="Email"
        placeholderTextColor="#aaa"
        style={{ backgroundColor: "#222", color: "#fff", marginBottom: 10, padding: 10 }}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Password"
        placeholderTextColor="#aaa"
        secureTextEntry
        style={{ backgroundColor: "#222", color: "#fff", marginBottom: 10, padding: 10 }}
        onChangeText={setPassword}
      />

      <TouchableOpacity
        style={{ backgroundColor: "#5a67d8", padding: 15, borderRadius: 8 }}
        onPress={handleRegister}
      >
        <Text style={{ color: "#fff", textAlign: "center" }}>Registrarse</Text>
      </TouchableOpacity>

      {msg ? <Text style={{ color: "red", marginTop: 10 }}>{msg}</Text> : null}
    </View>
  );
}
