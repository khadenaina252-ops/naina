import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import {
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen() {
  return (
    <ImageBackground
      source={require("../../assets/images/login-bg.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <StatusBar style="light" />

      {/* Dark overlay */}
      <View style={styles.overlay}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.logoCircle}>
              <Ionicons name="home" size={30} color="#FFFFFF" />
            </View>

            <View>
              <Text style={styles.brandName}>Smart Home</Text>
              <Text style={styles.brandAI}>AI</Text>
            </View>
          </View>

          {/* Main Glass Card */}
          <BlurView intensity={35} tint="dark" style={styles.glassCard}>
            {/* AI Icon */}
            <View style={styles.aiIconContainer}>
              <LinearGradient
                colors={["#C026D3", "#7C3AED"]}
                style={styles.aiIconGradient}
              >
                <Ionicons name="sparkles" size={42} color="#FFFFFF" />
              </LinearGradient>
            </View>

            <Text style={styles.title}>Your Home,</Text>

            <Text style={styles.titleHighlight}>Smarter with AI</Text>

            <Text style={styles.description}>
              Experience intelligent home automation, smart security and
              AI-powered assistance — all in one place.
            </Text>

            {/* Features */}
            <View style={styles.featuresContainer}>
              <View style={styles.featureItem}>
                <View style={styles.featureIcon}>
                  <Ionicons name="bulb-outline" size={21} color="#F0ABFC" />
                </View>

                <Text style={styles.featureText}>Smart Control</Text>
              </View>

              <View style={styles.featureItem}>
                <View style={styles.featureIcon}>
                  <Ionicons
                    name="shield-checkmark-outline"
                    size={21}
                    color="#F0ABFC"
                  />
                </View>

                <Text style={styles.featureText}>Secure</Text>
              </View>

              <View style={styles.featureItem}>
                <View style={styles.featureIcon}>
                  <Ionicons name="sparkles-outline" size={21} color="#F0ABFC" />
                </View>

                <Text style={styles.featureText}>AI Powered</Text>
              </View>
            </View>

            {/* Login Button */}
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => router.push("/login")}
            >
              <LinearGradient
                colors={["#C026D3", "#7C3AED"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.loginButton}
              >
                <Text style={styles.loginText}>LOGIN</Text>

                <Ionicons name="arrow-forward" size={21} color="#FFFFFF" />
              </LinearGradient>
            </TouchableOpacity>

            {/* Register Button */}
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.registerButton}
              onPress={() => router.push("/register")}
            >
              <Text style={styles.registerText}>CREATE ACCOUNT</Text>
            </TouchableOpacity>
          </BlurView>

          {/* Bottom Text */}
          <View style={styles.bottomSection}>
            <View style={styles.line} />

            <Text style={styles.bottomText}>AI • IoT • Smart Living</Text>

            <Text style={styles.version}>Smart Home AI</Text>
          </View>
        </ScrollView>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: "100%",
    height: "100%",
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(11, 7, 24, 0.72)",
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
    paddingVertical: 35,
  },

  /* HEADER */

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 25,
  },

  logoCircle: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: "#6B21A8",
    borderWidth: 1,
    borderColor: "#D946EF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  brandName: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "700",
  },

  brandAI: {
    color: "#F0ABFC",
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 3,
    marginTop: 2,
  },

  /* GLASS CARD */

  glassCard: {
    width: "100%",
    borderRadius: 30,
    overflow: "hidden",
    padding: 25,
    borderWidth: 1,
    borderColor: "rgba(217, 70, 239, 0.45)",
    backgroundColor: "rgba(15, 12, 35, 0.82)",
    shadowColor: "#D946EF",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 14,
    elevation: 7,
  },

  /* AI ICON */

  aiIconContainer: {
    alignItems: "center",
    marginBottom: 20,
  },

  aiIconGradient: {
    width: 82,
    height: 82,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 8,
  },

  /* TEXT */

  title: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "800",
    textAlign: "center",
  },

  titleHighlight: {
    color: "#E879F9",
    fontSize: 34,
    fontWeight: "800",
    textAlign: "center",
    marginTop: 3,
  },

  description: {
    color: "#CBD5E1",
    fontSize: 15,
    lineHeight: 23,
    textAlign: "center",
    marginTop: 18,
    marginBottom: 25,
  },

  /* FEATURES */

  featuresContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 28,
  },

  featureItem: {
    alignItems: "center",
    width: "31%",
  },

  featureIcon: {
    width: 45,
    height: 45,
    borderRadius: 15,
    backgroundColor: "rgba(139, 92, 246, 0.18)",
    borderWidth: 1,
    borderColor: "rgba(217, 70, 239, 0.40)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },

  featureText: {
    color: "#E2E8F0",
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
  },

  /* LOGIN */

  loginButton: {
    height: 56,
    borderRadius: 17,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },

  loginText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: 1,
  },

  /* REGISTER */

  registerButton: {
    height: 56,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: "rgba(217, 70, 239, 0.55)",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 13,
    backgroundColor: "rgba(124, 58, 237, 0.15)",
  },

  registerText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: 0.8,
  },

  /* BOTTOM */

  bottomSection: {
    alignItems: "center",
    marginTop: 28,
  },

  line: {
    width: 45,
    height: 2,
    backgroundColor: "#D946EF",
    borderRadius: 5,
    marginBottom: 12,
  },
  bottomText: {
    color: "#94A3B8",
    fontSize: 12,
    letterSpacing: 1.5,
  },

  version: {
    color: "#64748B",
    fontSize: 11,
    marginTop: 7,
  },
});
