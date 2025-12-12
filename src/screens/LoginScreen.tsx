// src/screens/LoginScreen.tsx
import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import { useDispatch } from "react-redux";

import { RootStackParamList } from "../types";
import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";
import { isValidEmail, minLength } from "../utils/validations";
import { colors } from "../theme/colors";
import { setUser } from "../store/userSlice"; // ✅ Import Redux

type LoginNav = NativeStackNavigationProp<RootStackParamList, "Login">;

export default function LoginScreen() {
  const navigation = useNavigation<LoginNav>();
  const dispatch = useDispatch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorEmail, setErrorEmail] = useState<string | null>(null);
  const [errorPassword, setErrorPassword] = useState<string | null>(null);

  const handleLogin = () => {
    let ok = true;
    setErrorEmail(null);
    setErrorPassword(null);

    if (!email.trim()) {
      setErrorEmail("El correo es obligatorio");
      ok = false;
    } else if (!isValidEmail(email)) {
      setErrorEmail("Correo inválido");
      ok = false;
    }

    if (!minLength(password, 6)) {
      setErrorPassword("La contraseña debe tener al menos 6 caracteres");
      ok = false;
    }

    if (!ok) return;

    // ✅ Guardar usuario en Redux
    dispatch(setUser({ name: "Bro Dev", email }));

    // Navegar a Tabs
    navigation.replace("Tabs");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenido, bro 👋</Text>

      <CustomInput
        label="Correo"
        placeholder="correo@ejemplo.com"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
        error={errorEmail}
        autoCapitalize="none"
      />

      <CustomInput
        label="Contraseña"
        placeholder="********"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        error={errorPassword}
      />

      <CustomButton title="Iniciar sesión" onPress={handleLogin} />
      <View style={{ height: 12 }} />
      <CustomButton
        title="Crear cuenta"
        onPress={() => navigation.navigate("Register")}
        style={{ backgroundColor: colors.accent }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 20, justifyContent: "center" },
  title: { color: colors.text, fontSize: 22, fontWeight: "700", marginBottom: 20, textAlign: "center" },
});
