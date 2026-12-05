import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../theme/ThemeContext";

export default function CameraScreen() {
  const { colors } = useTheme();

  const [cameraOnline, setCameraOnline] = useState(false);
  const [isRecording, setIsRecording] = useState(false);

  const handleCameraConnect = () => {
    // Future:
    // ESP32-CAM / IP Camera live stream will be connected here.

    setCameraOnline(true);

    Alert.alert(
      "Camera",
      "Camera connection will be activated when the hardware is connected.",
    );
  };

  const handleSnapshot = () => {
    if (!cameraOnline) {
      Alert.alert(
        "Camera Offline",
        "Please connect the camera hardware first.",
      );
      return;
    }

    Alert.alert("Snapshot", "Photo captured successfully.");
  };

  const handleRecording = () => {
    if (!cameraOnline) {
      Alert.alert(
        "Camera Offline",
        "Please connect the camera hardware first.",
      );
      return;
    }

    setIsRecording((previous) => !previous);
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      {/* ================= HEADER ================= */}

      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <TouchableOpacity
          style={[styles.backButton, { backgroundColor: colors.card }]}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>

        <View style={styles.headerTitleContainer}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>
            Front Door Camera
          </Text>

          <View style={styles.statusRow}>
            <View
              style={[
                styles.statusDot,
                {
                  backgroundColor: cameraOnline ? "#22C55E" : "#EF4444",
                },
              ]}
            />

            <Text style={[styles.statusText, { color: colors.secondaryText }]}>
              {cameraOnline ? "Camera Online" : "Camera Offline"}
            </Text>
          </View>
        </View>

        <View
          style={[styles.cameraHeaderIcon, { backgroundColor: colors.card }]}
        >
          <Ionicons name="videocam" size={24} color="#60A5FA" />
        </View>
      </View>

      {/* ================= SCROLLABLE CONTENT ================= */}

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* ================= CAMERA PREVIEW ================= */}

        <View
          style={[
            styles.cameraPreview,
            {
              backgroundColor: "#020617",
              borderColor: colors.border,
            },
          ]}
        >
          {!cameraOnline ? (
            <>
              <View style={styles.offlineIcon}>
                <Ionicons
                  name="videocam-off-outline"
                  size={70}
                  color="#64748B"
                />
              </View>

              <Text style={styles.offlineTitle}>Camera Offline</Text>

              <Text style={styles.offlineText}>
                Connect your camera hardware to view the live video feed.
              </Text>

              <TouchableOpacity
                style={styles.connectButton}
                onPress={handleCameraConnect}
              >
                <Ionicons name="wifi" size={20} color="#fff" />

                <Text style={styles.connectButtonText}>Connect Camera</Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              {/* Future ESP32-CAM live stream will appear here */}

              <View style={styles.livePreview}>
                <Ionicons name="videocam" size={70} color="#60A5FA" />

                <Text style={styles.livePreviewText}>Live Camera Feed</Text>

                <Text style={styles.futureText}>
                  ESP32-CAM stream will appear here
                </Text>
              </View>

              {/* LIVE BADGE */}

              <View style={styles.liveBadge}>
                <View style={styles.liveDot} />

                <Text style={styles.liveText}>LIVE</Text>
              </View>

              {/* CAMERA LOCATION */}

              <View style={styles.cameraTime}>
                <Text style={styles.cameraTimeText}>Front Door</Text>
              </View>
            </>
          )}
        </View>

        {/* ================= CAMERA CONTROLS ================= */}

        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Camera Controls
        </Text>

        <View style={styles.controlsRow}>
          {/* SNAPSHOT */}

          <TouchableOpacity
            style={[styles.controlButton, { backgroundColor: colors.card }]}
            onPress={handleSnapshot}
            activeOpacity={0.8}
          >
            <View style={styles.controlIcon}>
              <Ionicons name="camera-outline" size={28} color="#60A5FA" />
            </View>

            <Text style={[styles.controlText, { color: colors.text }]}>
              Snapshot
            </Text>
          </TouchableOpacity>

          {/* RECORD */}

          <TouchableOpacity
            style={[styles.controlButton, { backgroundColor: colors.card }]}
            onPress={handleRecording}
            activeOpacity={0.8}
          >
            <View
              style={[
                styles.controlIcon,
                isRecording && {
                  backgroundColor: "#7F1D1D",
                },
              ]}
            >
              <Ionicons
                name={
                  isRecording
                    ? "stop-circle-outline"
                    : "radio-button-on-outline"
                }
                size={28}
                color={isRecording ? "#EF4444" : "#F87171"}
              />
            </View>

            <Text style={[styles.controlText, { color: colors.text }]}>
              {isRecording ? "Stop" : "Record"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* ================= CAMERA INFORMATION ================= */}

        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Camera Information
        </Text>

        <View style={[styles.infoCard, { backgroundColor: colors.card }]}>
          {/* LOCATION */}

          <View style={styles.infoRow}>
            <Ionicons name="location-outline" size={22} color="#60A5FA" />

            <View style={styles.infoTextContainer}>
              <Text style={[styles.infoLabel, { color: colors.secondaryText }]}>
                Location
              </Text>

              <Text style={[styles.infoValue, { color: colors.text }]}>
                Front Door
              </Text>
            </View>
          </View>

          <View style={styles.divider} />

          {/* CONNECTION */}

          <View style={styles.infoRow}>
            <Ionicons name="wifi-outline" size={22} color="#22C55E" />

            <View style={styles.infoTextContainer}>
              <Text style={[styles.infoLabel, { color: colors.secondaryText }]}>
                Connection
              </Text>

              <Text style={[styles.infoValue, { color: colors.text }]}>
                {cameraOnline ? "Connected" : "Not Connected"}
              </Text>
            </View>
          </View>

          <View style={styles.divider} />

          {/* SECURITY */}

          <View style={styles.infoRow}>
            <Ionicons
              name="shield-checkmark-outline"
              size={22}
              color="#A78BFA"
            />

            <View style={styles.infoTextContainer}>
              <Text style={[styles.infoLabel, { color: colors.secondaryText }]}>
                Security
              </Text>

              <Text style={[styles.infoValue, { color: colors.text }]}>
                Secure Camera
              </Text>
            </View>
          </View>
        </View>

        {/* ================= MOTION DETECTION ================= */}

        <View style={[styles.motionCard, { backgroundColor: colors.card }]}>
          <View style={styles.motionIcon}>
            <Ionicons name="scan-outline" size={28} color="#FACC15" />
          </View>

          <View style={styles.motionTextContainer}>
            <Text style={[styles.motionTitle, { color: colors.text }]}>
              Motion Detection
            </Text>

            <Text
              style={[styles.motionSubtitle, { color: colors.secondaryText }]}
            >
              Available after camera hardware integration
            </Text>
          </View>
        </View>

        {/* ================= FUTURE FEATURES ================= */}

        <View style={[styles.futureCard, { backgroundColor: colors.card }]}>
          <Ionicons name="hardware-chip-outline" size={28} color="#60A5FA" />

          <Text style={[styles.futureTitle, { color: colors.text }]}>
            Hardware Integration
          </Text>

          <Text
            style={[styles.futureDescription, { color: colors.secondaryText }]}
          >
            ESP32-CAM will provide the real-time camera stream when the hardware
            is connected to your Smart Home system.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  /* ================= HEADER ================= */

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingVertical: 15,
    borderBottomWidth: 1,
  },

  backButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },

  headerTitleContainer: {
    flex: 1,
    marginLeft: 14,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
  },

  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },

  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },

  statusText: {
    fontSize: 12,
  },

  cameraHeaderIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },

  /* ================= CONTENT ================= */

  content: {
    flex: 1,
  },

  contentContainer: {
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 50,
  },

  /* ================= CAMERA PREVIEW ================= */

  cameraPreview: {
    height: 260,
    borderRadius: 22,
    borderWidth: 1,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },

  offlineIcon: {
    marginBottom: 12,
  },

  offlineTitle: {
    color: "#E2E8F0",
    fontSize: 21,
    fontWeight: "700",
  },

  offlineText: {
    color: "#94A3B8",
    fontSize: 14,
    textAlign: "center",
    lineHeight: 21,
    marginTop: 8,
    paddingHorizontal: 35,
  },

  connectButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2563EB",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 15,
    marginTop: 18,
  },

  connectButtonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
    marginLeft: 8,
  },

  /* ================= LIVE PREVIEW ================= */

  livePreview: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  livePreviewText: {
    color: "#E2E8F0",
    fontSize: 20,
    fontWeight: "700",
    marginTop: 12,
  },

  futureText: {
    color: "#64748B",
    fontSize: 13,
    marginTop: 6,
  },

  liveBadge: {
    position: "absolute",
    top: 14,
    left: 14,
    backgroundColor: "#DC2626",
    borderRadius: 15,
    paddingHorizontal: 10,
    paddingVertical: 6,
    flexDirection: "row",
    alignItems: "center",
  },

  liveDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#fff",
    marginRight: 5,
  },

  liveText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "800",
  },

  cameraTime: {
    position: "absolute",
    bottom: 12,
    left: 14,
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },

  cameraTimeText: {
    color: "#fff",
    fontSize: 12,
  },

  /* ================= SECTION ================= */

  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginTop: 22,
    marginBottom: 12,
  },

  /* ================= CONTROLS ================= */

  controlsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  controlButton: {
    width: "48%",
    borderRadius: 18,
    paddingVertical: 18,
    alignItems: "center",
  },

  controlIcon: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: "#172554",
    justifyContent: "center",
    alignItems: "center",
  },

  controlText: {
    fontSize: 15,
    fontWeight: "600",
    marginTop: 9,
  },

  /* ================= INFORMATION ================= */

  infoCard: {
    borderRadius: 18,
    padding: 18,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  infoTextContainer: {
    marginLeft: 14,
  },

  infoLabel: {
    fontSize: 12,
  },

  infoValue: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 3,
  },

  divider: {
    height: 1,
    backgroundColor: "#334155",
    marginVertical: 15,
  },

  /* ================= MOTION ================= */

  motionCard: {
    marginTop: 15,
    borderRadius: 18,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
  },

  motionIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#422006",
    justifyContent: "center",
    alignItems: "center",
  },

  motionTextContainer: {
    flex: 1,
    marginLeft: 14,
  },

  motionTitle: {
    fontSize: 16,
    fontWeight: "700",
  },

  motionSubtitle: {
    fontSize: 12,
    lineHeight: 18,
    marginTop: 4,
  },

  /* ================= FUTURE HARDWARE ================= */

  futureCard: {
    marginTop: 15,
    borderRadius: 18,
    padding: 20,
    alignItems: "center",
    marginBottom: 10,
  },

  futureTitle: {
    fontSize: 17,
    fontWeight: "700",
    marginTop: 10,
  },

  futureDescription: {
    fontSize: 13,
    lineHeight: 20,
    textAlign: "center",
    marginTop: 8,
  },
});
