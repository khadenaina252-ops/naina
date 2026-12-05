import { useState } from "react";
import {
  Alert,
  ImageBackground,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Ionicons } from "@expo/vector-icons";
import Checkbox from "expo-checkbox";
import { LinearGradient } from "expo-linear-gradient";

import { router } from "expo-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebaseConfig";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const handleLogin = async () => {
    if (email.trim() === "" || password.trim() === "") {
      Alert.alert("Missing Details", "Please enter Email and Password.");
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);

      Alert.alert("Login Successful 🎉", "Welcome to Smart Home", [
        {
          text: "OK",
          onPress: () => router.replace("/dashboard"),
        },
      ]);
    } catch (error: any) {
      Alert.alert("Login Failed", "Invalid Email or Password");

      console.log(error.code);
      console.log(error.message);
    }
  };

  return (
    <ImageBackground
      source={require("../../assets/images/login-bg.png")}
      style={styles.background}
      resizeMode="stretch"
    >
      <View style={styles.overlay}>
        <SafeAreaView style={styles.container}>
          <View style={styles.card}>
            <Text style={styles.logo}>🏠</Text>

            <Text style={styles.title}>Smart Home AI</Text>

            <Text style={styles.subtitle}>Welcome Back 👋</Text>

            <View style={styles.inputBox}>
              <Ionicons name="mail-outline" size={22} color="#fff" />

              <TextInput
                placeholder="Email Address"
                placeholderTextColor="#D1D5DB"
                style={styles.input}
                value={email}
                keyboardType="email-address"
                autoCapitalize="none"
                onChangeText={setEmail}
              />
            </View>

            <View style={styles.inputBox}>
              <Ionicons name="lock-closed-outline" size={22} color="#fff" />

              <TextInput
                placeholder="Password"
                placeholderTextColor="#D1D5DB"
                secureTextEntry={!showPassword}
                style={styles.input}
                value={password}
                onChangeText={setPassword}
              />

              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Ionicons
                  name={showPassword ? "eye-outline" : "eye-off-outline"}
                  size={22}
                  color="#fff"
                />
              </TouchableOpacity>
            </View>

            <View style={styles.row}>
              <View style={styles.remember}>
                <Checkbox
                  value={remember}
                  onValueChange={setRemember}
                  color="#C026D3"
                />

                <Text style={styles.rememberText}>Remember Me</Text>
              </View>

              <TouchableOpacity>
                <Text style={[styles.forgot, { color: "#F0ABFC" }]}>
                  Forgot Password?
                </Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity onPress={handleLogin}>
              <LinearGradient
                colors={["#C026D3", "#7C3AED"]}
                style={styles.button}
              >
                <Text style={styles.buttonText}>LOGIN</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.replace("/register")}>
              <Text style={styles.link}>
                Don't have an account?
                <Text style={{ color: "#F0ABFC" }}>Sign Up</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: "center",
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.20)",
  },

  card: {
    width: "95%",
    backgroundColor: "rgba(15, 12, 35, 0.92)",
    borderRadius: 28,
    padding: 25,
    borderWidth: 1,
    borderColor: "rgba(217, 70, 239, 0.55)",
    elevation: 8,
    shadowColor: "#D946EF",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.22,
    shadowRadius: 12,
  },

  logo: {
    fontSize: 60,
    textAlign: "center",
    marginBottom: 15,
  },

  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(139, 92, 246, 0.16)",
    borderRadius: 15,
    paddingHorizontal: 15,
    marginTop: 18,
    borderWidth: 1,
    borderColor: "rgba(192, 38, 211, 0.35)",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
    gap: 8,
  },

  remember: {
    flexDirection: "row",
    alignItems: "center",
  },

  rememberText: {
    color: "#fff",
    marginLeft: 8,
  },

  forgot: {
    color: "#60A5FA",
    fontWeight: "600",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "800",
    textAlign: "center",
    letterSpacing: 0.3,
  },

  subtitle: {
    color: "#C4B5FD",
    textAlign: "center",
    marginTop: 8,
    marginBottom: 28,
    fontSize: 16,
  },

  input: {
    flex: 1,
    color: "#fff",
    paddingVertical: 15,
    paddingHorizontal: 12,
    fontSize: 16,
  },

  button: {
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 12,
    borderWidth: 1,
    borderColor: "rgba(240, 171, 252, 0.4)",
    elevation: 5,
    shadowColor: "#D946EF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },

  link: {
    color: "#60A5FA",
    textAlign: "center",
    marginTop: 25,
    fontSize: 15,
  },
});
