import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useTheme } from "../theme/ThemeContext";

export default function PrivacySecurityScreen() {
  const { colors } = useTheme();

  const [biometric, setBiometric] = useState(false);
  const [activityStatus, setActivityStatus] = useState(true);

  const handleBiometric = (value: boolean) => {
    setBiometric(value);

    Alert.alert(
      value ? "Biometric Enabled 🔐" : "Biometric Disabled",
      value
        ? "Biometric authentication is enabled for this app."
        : "Biometric authentication has been disabled.",
    );
  };

  const handleActivityStatus = (value: boolean) => {
    setActivityStatus(value);

    Alert.alert(
      value ? "Activity Status Enabled" : "Activity Status Disabled",
      value
        ? "Your smart home activity status can be displayed."
        : "Your smart home activity status is now private.",
    );
  };

  const showPasswordInfo = () => {
    Alert.alert(
      "Password & Login",
      "Your account is protected using Firebase Authentication. You can change your password from your account login settings.",
    );
  };

  const showDataInfo = () => {
    Alert.alert(
      "Your Data",
      "Your profile and smart home preferences are securely stored in Firebase.",
    );
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={28} color={colors.text} />
        </TouchableOpacity>

        <Text style={[styles.heading, { color: colors.text }]}>
          Privacy & Security
        </Text>

        <View style={{ width: 28 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <TouchableOpacity
            style={[styles.row, { borderBottomColor: colors.border }]}
            onPress={showPasswordInfo}
          >
            <View style={styles.left}>
              <Ionicons name="key-outline" size={24} color="#D946EF" />

              <Text style={[styles.text, { color: colors.text }]}>
                Password & Login
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={22}
              color={colors.secondaryText}
            />
          </TouchableOpacity>

          <View style={[styles.row, { borderBottomColor: colors.border }]}>
            <View style={styles.left}>
              <Ionicons name="finger-print-outline" size={24} color="#D946EF" />

              <Text style={[styles.text, { color: colors.text }]}>
                Biometric Login
              </Text>
            </View>

            <Switch
              value={biometric}
              onValueChange={handleBiometric}
              trackColor={{ false: "#3B2D50", true: "#A855F7" }}
              thumbColor={biometric ? "#F0ABFC" : "#D1D5DB"}
            />
          </View>

          <View style={[styles.row, { borderBottomColor: colors.border }]}>
            <View style={styles.left}>
              <Ionicons name="pulse-outline" size={24} color="#D946EF" />

              <Text style={[styles.text, { color: colors.text }]}>
                Activity Status
              </Text>
            </View>

            <Switch
              value={activityStatus}
              onValueChange={handleActivityStatus}
              trackColor={{ false: "#3B2D50", true: "#A855F7" }}
              thumbColor={activityStatus ? "#F0ABFC" : "#D1D5DB"}
            />
          </View>

          <TouchableOpacity style={styles.row} onPress={showDataInfo}>
            <View style={styles.left}>
              <Ionicons
                name="shield-checkmark-outline"
                size={24}
                color="#D946EF"
              />

              <Text style={[styles.text, { color: colors.text }]}>
                Your Data & Privacy
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={22}
              color={colors.secondaryText}
            />
          </TouchableOpacity>
        </View>

        <Text style={[styles.note, { color: "#C084FC" }]}>
          Your privacy and account security are important to us.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 18,
  },

  heading: {
    fontSize: 22,
    fontWeight: "bold",
  },

  card: {
    margin: 20,
    borderRadius: 22,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#6B3A78",
    elevation: 4,
    shadowColor: "#D946EF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 18,
    borderBottomWidth: 1,
    minHeight: 70,
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  text: {
    fontSize: 16,
    marginLeft: 15,
  },

  note: {
    textAlign: "center",
    marginHorizontal: 30,
    fontSize: 14,
    lineHeight: 22,
  },
});
