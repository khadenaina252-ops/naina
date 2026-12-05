import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import {
  Alert,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useTheme } from "../theme/ThemeContext";

export default function AboutScreen() {
  const { colors } = useTheme();

  const showVersion = () => {
    Alert.alert("App Version", "Smart Home AI\nVersion 1.0.0");
  };

  const showFeatures = () => {
    Alert.alert(
      "Smart Home AI Features",
      "• Smart device control\n• AI Assistant\n• Real-time device status\n• Temperature & humidity monitoring\n• Notifications\n• User profile and settings",
    );
  };

  const openSupport = async () => {
    const email = "support@smarthomeai.com";

    try {
      await Linking.openURL(`mailto:${email}?subject=Smart Home AI Support`);
    } catch (error) {
      Alert.alert("Support", `Please contact us at ${email}`);
    }
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={28} color={colors.text} />
        </TouchableOpacity>

        <Text style={[styles.heading, { color: colors.text }]}>About App</Text>

        <View style={{ width: 28 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.logoSection}>
          <View style={styles.logo}>
            <Ionicons name="home" size={55} color="#fff" />
          </View>

          <Text style={[styles.appName, { color: colors.text }]}>
            Smart Home AI
          </Text>

          <Text style={[styles.tagline, { color: colors.secondaryText }]}>
            Smart Living. Powered by AI.
          </Text>
        </View>

        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <TouchableOpacity
            style={[styles.row, { borderBottomColor: colors.border }]}
            onPress={showVersion}
          >
            <View style={styles.left}>
              <Ionicons
                name="phone-portrait-outline"
                size={24}
                color="#D946EF"
              />

              <Text style={[styles.text, { color: colors.text }]}>
                App Version
              </Text>
            </View>

            <Text style={[styles.value, { color: colors.secondaryText }]}>
              1.0.0
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, { borderBottomColor: colors.border }]}
            onPress={showFeatures}
          >
            <View style={styles.left}>
              <Ionicons name="sparkles-outline" size={24} color="#D946EF" />

              <Text style={[styles.text, { color: colors.text }]}>
                Features
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={22}
              color={colors.secondaryText}
            />
          </TouchableOpacity>

          <TouchableOpacity style={styles.row} onPress={openSupport}>
            <View style={styles.left}>
              <Ionicons name="help-circle-outline" size={24} color="#D946EF" />

              <Text style={[styles.text, { color: colors.text }]}>
                Contact Support
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={22}
              color={colors.secondaryText}
            />
          </TouchableOpacity>
        </View>

        <Text style={[styles.description, { color: colors.secondaryText }]}>
          Smart Home AI helps users manage and monitor their smart home devices
          from one intelligent platform.
        </Text>

        <Text style={[styles.footer, { color: colors.secondaryText }]}>
          Made with ❤️ for smarter living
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

  logoSection: {
    alignItems: "center",
    marginTop: 25,
    marginBottom: 28,
  },

  logo: {
    width: 100,
    height: 100,
    borderRadius: 30,
    backgroundColor: "#6B21A8",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
    borderWidth: 2,
    borderColor: "#D946EF",
    elevation: 8,
    shadowColor: "#D946EF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
  },

  appName: {
    fontSize: 28,
    fontWeight: "bold",
    letterSpacing: 0.4,
  },

  tagline: {
    marginTop: 8,
    fontSize: 15,
  },

  card: {
    marginHorizontal: 20,
    marginTop: 5,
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
    minHeight: 70,
    borderBottomWidth: 1,
  },

  left: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  text: {
    fontSize: 16,
    marginLeft: 15,
    fontWeight: "500",
  },

  value: {
    fontSize: 15,
    color: "#C084FC",
    fontWeight: "700",
  },

  description: {
    textAlign: "center",
    marginHorizontal: 30,
    marginTop: 28,
    lineHeight: 24,
    fontSize: 15,
  },

  footer: {
    textAlign: "center",
    marginTop: 30,
    marginBottom: 30,
    fontSize: 14,
    color: "#F0ABFC",
  },
});
