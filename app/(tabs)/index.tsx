import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert, ActivityIndicator } from "react-native";

// ---------------- LOGIN SCREEN ----------------
interface LoginProps {
  onLogin: (usuario: { id: number; nombre: string }) => void;
}

const LoginScreen = ({ onLogin }: LoginProps) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Por favor ingresa email y contraseña");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:4000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (res.status === 200) {
        const data = await res.json();
        onLogin({ id: data.id, nombre: data.nombre });
      } else {
        const err = await res.json();
        Alert.alert("Error", err.error || "Login fallido");
      }
    } catch (error) {
      Alert.alert("Error", "No se pudo conectar al servidor");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.loginContainer}>
      <Text style={styles.loginTitle}>Iniciar Sesión</Text>
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      {loading ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        <Button title="Ingresar" onPress={handleLogin} />
      )}
    </View>
  );
};

// ---------------- APP PRINCIPAL ----------------
export default function App() {
  const [usuario, setUsuario] = useState<{ id: number; nombre: string } | null>(null);

  if (!usuario) {
    return <LoginScreen onLogin={setUsuario} />;
  }

  return (
    <View style={styles.homeContainer}>
      <Text style={styles.welcome}>¡Bienvenido, {usuario.nombre}!</Text>
      <Button title="Cerrar Sesión" onPress={() => setUsuario(null)} />
    </View>
  );
}

// ---------------- ESTILOS ----------------
const styles = StyleSheet.create({
  loginContainer: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  loginTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 10,
    marginBottom: 15,
  },
  homeContainer: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  welcome: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
  },
});
