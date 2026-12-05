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

import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../firebaseConfig";

export default function RegisterScreen() {
  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [agree, setAgree] = useState(false);

  const handleRegister = async () => {
    if (
      name.trim() === "" ||
      email.trim() === "" ||
      password.trim() === "" ||
      confirmPassword.trim() === ""
    ) {
      Alert.alert("Missing Details", "Please fill all fields.");
      return;
    }

    if (!agree) {
      Alert.alert("Terms Required", "Please accept Terms & Conditions.");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Password Error", "Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Weak Password", "Password must be at least 6 characters.");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );

      const user = userCredential.user;

      await setDoc(doc(db, "users", user.uid), {
        name: name,
        email: email,
        profileImage: "",
        temperature: "Not Set",
        humidity: "Not Set",
        createdAt: new Date().toISOString(),
      });

      Alert.alert("Success 🎉", "Account Created Successfully", [
        {
          text: "OK",
          onPress: () => router.replace("/login"),
        },
      ]);
    } catch (error: any) {
      Alert.alert("Registration Failed", error.message);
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

            <Text style={styles.title}>Create Account</Text>

            <Text style={styles.subtitle}>Smart Home AI</Text>

            <View style={styles.inputBox}>
              <Ionicons name="person-outline" size={22} color="#fff" />

              <TextInput
                placeholder="Full Name"
                placeholderTextColor="#D1D5DB"
                style={styles.input}
                value={name}
                onChangeText={setName}
              />
            </View>

            <View style={styles.inputBox}>
              <Ionicons name="mail-outline" size={22} color="#fff" />

              <TextInput
                placeholder="Email Address"
                placeholderTextColor="#D1D5DB"
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
                value={email}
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

            <View style={styles.inputBox}>
              <Ionicons
                name="shield-checkmark-outline"
                size={22}
                color="#fff"
              />

              <TextInput
                placeholder="Confirm Password"
                placeholderTextColor="#D1D5DB"
                secureTextEntry={!showConfirmPassword}
                style={styles.input}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
              />

              <TouchableOpacity
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                <Ionicons
                  name={showConfirmPassword ? "eye-outline" : "eye-off-outline"}
                  size={22}
                  color="#fff"
                />
              </TouchableOpacity>
            </View>

            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginTop: 18,
              }}
            >
              <Checkbox
                value={agree}
                onValueChange={setAgree}
                color="#2563EB"
              />

              <Text
                style={{
                  color: "#fff",
                  marginLeft: 10,
                }}
              >
                I agree to Terms & Conditions
              </Text>
            </View>

            <TouchableOpacity onPress={handleRegister}>
              <LinearGradient
                colors={["#C026D3", "#7C3AED"]}
                style={styles.button}
              >
                <Text style={styles.buttonText}>CREATE ACCOUNT</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.replace("/login")}>
              <Text style={styles.link}>
                Already have an account?
                <Text style={{ color: "#60A5FA" }}>Login</Text>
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
    backgroundColor: "rgba(0,0,0,0.25)",
  },

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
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

  title: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
  },

  subtitle: {
    color: "#C4B5FD",
    fontSize: 16,
    textAlign: "center",
    marginTop: 8,
    marginBottom: 30,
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

  input: {
    flex: 1,
    color: "#fff",
    paddingVertical: 15,
    paddingHorizontal: 12,
    fontSize: 16,
  },

  button: {
    marginTop: 25,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(240, 171, 252, 0.4)",
    elevation: 5,
    shadowColor: "#D946EF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },

  buttonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "bold",
    letterSpacing: 1,
  },

  link: {
    color: "#E2E8F0",
    textAlign: "center",
    marginTop: 25,
    fontSize: 15,
  },
});
