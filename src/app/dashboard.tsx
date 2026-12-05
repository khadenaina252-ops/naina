import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { doc, getDoc, onSnapshot, updateDoc } from "firebase/firestore";
import { useEffect, useMemo, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { logActivity } from "../utils/activityLogger";

import { auth, db } from "../firebaseConfig";
import { useTheme } from "../theme/ThemeContext";

export default function Dashboard() {
  const { colors } = useTheme();

  // =====================================================
  // DEVICE STATES
  // =====================================================

  const [light, setLight] = useState(true);
  const [fan, setFan] = useState(false);
  const [ac, setAc] = useState(true);
  const [door, setDoor] = useState(true);
  // =====================================================
  // UPDATE DEVICE IN FIRESTORE
  // =====================================================

  const updateDeviceStatus = async (deviceId: string, status: boolean) => {
    try {
      await updateDoc(doc(db, "devices", deviceId), {
        status,
      });

      console.log(`${deviceId} status:`, status);
    } catch (error) {
      console.log(`${deviceId} update error:`, error);
    }
  };
  // =====================================================
  // USER DATA
  // =====================================================

  const [profileName, setProfileName] = useState("User");

  // =====================================================
  // NOTIFICATIONS
  // =====================================================

  const [hasUnreadNotifications, setHasUnreadNotifications] = useState(true);

  // =====================================================
  // ENVIRONMENT DATA
  // =====================================================

  const [temperature, setTemperature] = useState<string>("Not Set");
  const [humidity, setHumidity] = useState<string>("Not Set");

  // =====================================================
  // ENERGY DATA
  // =====================================================

  const [todayEnergy, setTodayEnergy] = useState<string>("Not Set");

  // =====================================================
  // LOAD USER DASHBOARD DATA
  // =====================================================

  useEffect(() => {
    const loadDashboardData = async () => {
      const user = auth.currentUser;

      if (!user) {
        console.log("No logged-in user found.");
        return;
      }

      try {
        console.log("Loading dashboard for:", user.uid);

        const userRef = doc(db, "users", user.uid);

        const userDoc = await getDoc(userRef);

        if (!userDoc.exists()) {
          console.log("User document does not exist.");
          return;
        }

        const data = userDoc.data();

        // =================================================
        // PROFILE NAME
        // =================================================

        if (data.name) {
          setProfileName(String(data.name));
        }

        // =================================================
        // TEMPERATURE
        // =================================================

        if (
          data.temperature !== undefined &&
          data.temperature !== null &&
          data.temperature !== ""
        ) {
          setTemperature(String(data.temperature));
        } else {
          setTemperature("Not Set");
        }

        // =================================================
        // HUMIDITY
        // =================================================

        if (
          data.humidity !== undefined &&
          data.humidity !== null &&
          data.humidity !== ""
        ) {
          setHumidity(String(data.humidity));
        } else {
          setHumidity("Not Set");
        }

        // =================================================
        // TODAY'S ENERGY
        // =================================================

        if (
          data.todayEnergy !== undefined &&
          data.todayEnergy !== null &&
          data.todayEnergy !== ""
        ) {
          setTodayEnergy(String(data.todayEnergy));
        } else {
          setTodayEnergy("Not Set");
        }

        // =================================================
        // NOTIFICATION READ STATUS
        // =================================================

        const notificationReadStatus = data.notificationReadStatus;

        if (notificationReadStatus) {
          const hasUnread = Object.values(notificationReadStatus).some(
            (status) => status === false,
          );

          setHasUnreadNotifications(hasUnread);
        } else {
          setHasUnreadNotifications(true);
        }

        console.log("Dashboard data loaded:", data);
      } catch (error) {
        console.log("Dashboard data loading error:", error);
      }
    };

    loadDashboardData();
  }, []);

  // Existing Firebase dashboard data loading
  useEffect(() => {
    const loadDashboardData = async () => {
      // Tumhara existing Firebase code
    };

    loadDashboardData();
  }, []);

  // NEW: TEMPERATURE SIMULATION
  useEffect(() => {
    let currentTemperature = 25;

    const temperatureInterval = setInterval(() => {
      currentTemperature = Math.floor(Math.random() * 6) + 23;

      setTemperature(String(currentTemperature));
    }, 5000);

    return () => {
      clearInterval(temperatureInterval);
    };
  }, []);

  // =====================================================
  // HUMIDITY SIMULATION
  // =====================================================

  useEffect(() => {
    let currentHumidity = 50;

    const humidityInterval = setInterval(() => {
      currentHumidity = Math.floor(Math.random() * 31) + 40;

      setHumidity(String(currentHumidity));
    }, 5000);

    return () => {
      clearInterval(humidityInterval);
    };
  }, []);

  // =====================================================
  // ENERGY CONSUMPTION SIMULATION
  // =====================================================

  useEffect(() => {
    const energyInterval = setInterval(() => {
      const lightPower = light ? 10 : 0;
      const fanPower = fan ? 75 : 0;
      const acPower = ac ? 1200 : 0;

      const totalPower = lightPower + fanPower + acPower;

      // Convert watts into kWh for 5 seconds
      const energyUsed = (totalPower * 5) / 3600000;

      setTodayEnergy((previousEnergy) => {
        const currentEnergy = Number.parseFloat(previousEnergy);
        const baseEnergy = Number.isFinite(currentEnergy) ? currentEnergy : 0;

        return (baseEnergy + energyUsed).toFixed(6);
      });
    }, 5000);

    return () => {
      clearInterval(energyInterval);
    };
  }, [light, fan, ac]);

  // =====================================================
  // REALTIME DEVICE STATUS
  // =====================================================

  useEffect(() => {
    const unsubscribeLight = onSnapshot(
      doc(db, "devices", "livingRoomLight"),
      (snapshot) => {
        if (snapshot.exists()) {
          setLight(snapshot.data().status ?? false);
        }
      },
      (error) => {
        console.log("Light realtime error:", error);
      },
    );

    const unsubscribeFan = onSnapshot(
      doc(db, "devices", "kitchenFan"),
      (snapshot) => {
        if (snapshot.exists()) {
          setFan(snapshot.data().status ?? false);
        }
      },
      (error) => {
        console.log("Fan realtime error:", error);
      },
    );

    const unsubscribeAc = onSnapshot(
      doc(db, "devices", "bedroomAc"),
      (snapshot) => {
        if (snapshot.exists()) {
          setAc(snapshot.data().status ?? false);
        }
      },
      (error) => {
        console.log("AC realtime error:", error);
      },
    );

    const unsubscribeDoor = onSnapshot(
      doc(db, "devices", "mainDoor"),
      (snapshot) => {
        if (snapshot.exists()) {
          setDoor(snapshot.data().status ?? false);
        }
      },
      (error) => {
        console.log("Door realtime error:", error);
      },
    );

    return () => {
      unsubscribeLight();
      unsubscribeFan();
      unsubscribeAc();
      unsubscribeDoor();
    };
  }, []);
  // =====================================================
  // GREETING
  // =====================================================

  const greeting = useMemo(() => {
    const hour = new Date().getHours();

    if (hour < 12) return "Good Morning ☀️";

    if (hour < 17) return "Good Afternoon 🌤️";

    return "Good Evening 🌙";
  }, []);

  return (
    <SafeAreaView
      style={[
        styles.container,
        {
          backgroundColor: "#0B0718",
        },
      ]}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 40,
        }}
      >
        {/* =================================================
            HEADER
        ================================================= */}

        <View style={styles.header}>
          <View>
            <Text
              style={[
                styles.greeting,
                {
                  color: colors.secondaryText,
                },
              ]}
            >
              {greeting}
            </Text>

            <Text
              style={[
                styles.title,
                {
                  color: colors.text,
                },
              ]}
            >
              {profileName}
            </Text>

            <Text
              style={[
                styles.subtitle,
                {
                  color: colors.secondaryText,
                },
              ]}
            >
              Control your smart home effortlessly
            </Text>
          </View>

          <View style={styles.headerIcons}>
            {/* Notifications */}

            <TouchableOpacity
              style={[
                styles.iconButton,
                {
                  backgroundColor: colors.card,
                },
              ]}
              onPress={() => router.push("/notifications" as any)}
            >
              <Ionicons
                name="notifications-outline"
                size={23}
                color={colors.text}
              />

              {hasUnreadNotifications && <View style={styles.badge} />}
            </TouchableOpacity>

            {/* Settings */}

            <TouchableOpacity
              style={styles.iconButton}
              onPress={() => router.push("/settings")}
            >
              <Ionicons name="settings-outline" size={23} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        {/* =================================================
            TODAY'S ENERGY
        ================================================= */}

        <LinearGradient
          colors={["#C026D3", "#7C3AED"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.energyCard}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <View>
              <Text style={styles.energyTitle}>Today's Energy</Text>

              <Text style={styles.energyValue}>
                {todayEnergy === "Not Set"
                  ? "No data yet"
                  : `${todayEnergy} kWh`}
              </Text>

              <Text style={styles.energySub}>Energy consumption today</Text>
            </View>

            <Ionicons name="flash" size={55} color="#fff" />
          </View>
        </LinearGradient>

        {/* =================================================
            SMART DEVICES
        ================================================= */}

        <Text
          style={[
            styles.section,
            {
              color: colors.text,
            },
          ]}
        >
          Smart Devices
        </Text>

        {/* LIGHT */}

        <View
          style={[
            styles.deviceCard,
            {
              backgroundColor: colors.card,
            },
          ]}
        >
          <View style={styles.left}>
            <Ionicons name="bulb-outline" size={28} color="#FACC15" />

            <View style={{ marginLeft: 15 }}>
              <Text
                style={[
                  styles.deviceTitle,
                  {
                    color: colors.text,
                  },
                ]}
              >
                Living Room
              </Text>

              <Text
                style={[
                  styles.deviceSubtitle,
                  {
                    color: colors.secondaryText,
                  },
                ]}
              >
                Smart Lights
                <Text
                  style={[
                    styles.deviceStatus,
                    {
                      color: light ? "#22C55E" : "#94A3B8",
                    },
                  ]}
                >
                  {light ? "● ON" : "● OFF"}
                </Text>
              </Text>
            </View>
          </View>

          <Switch
            value={light}
            trackColor={{ false: "#3B2D50", true: "#A855F7" }}
            thumbColor={light ? "#F0ABFC" : "#D1D5DB"}
            onValueChange={(value) => {
              setLight(value);
              updateDeviceStatus("livingRoomLight", value);
              logActivity("livingRoomLight", "Living Room Light", value);
            }}
          />
        </View>

        {/* AC */}

        <View
          style={[
            styles.deviceCard,
            {
              backgroundColor: colors.card,
            },
          ]}
        >
          <View style={styles.left}>
            <Ionicons name="snow-outline" size={28} color="#67E8F9" />

            <View style={{ marginLeft: 15 }}>
              <Text
                style={[
                  styles.deviceTitle,
                  {
                    color: colors.text,
                  },
                ]}
              >
                Bedroom
              </Text>

              <Text
                style={[
                  styles.deviceSubtitle,
                  {
                    color: colors.secondaryText,
                  },
                ]}
              >
                Air Conditioner
                <Text
                  style={[
                    styles.deviceStatus,
                    {
                      color: ac ? "#22C55E" : "#94A3B8",
                    },
                  ]}
                >
                  {ac ? "● ON" : "● OFF"}
                </Text>
              </Text>
            </View>
          </View>

          <Switch
            value={ac}
            trackColor={{ false: "#3B2D50", true: "#A855F7" }}
            thumbColor={ac ? "#F0ABFC" : "#D1D5DB"}
            onValueChange={(value) => {
              setAc(value);
              updateDeviceStatus("bedroomAc", value);
              logActivity("bedroomAc", "Bedroom AC", value);
            }}
          />
        </View>

        {/* FAN */}

        <View
          style={[
            styles.deviceCard,
            {
              backgroundColor: colors.card,
            },
          ]}
        >
          <View style={styles.left}>
            <Ionicons name="leaf-outline" size={28} color="#22C55E" />

            <View style={{ marginLeft: 15 }}>
              <Text
                style={[
                  styles.deviceTitle,
                  {
                    color: colors.text,
                  },
                ]}
              >
                Kitchen
              </Text>

              <Text
                style={[
                  styles.deviceSubtitle,
                  {
                    color: colors.secondaryText,
                  },
                ]}
              >
                Smart Fan
                <Text
                  style={[
                    styles.deviceStatus,
                    {
                      color: fan ? "#22C55E" : "#94A3B8",
                    },
                  ]}
                >
                  {fan ? "● ON" : "● OFF"}
                </Text>
              </Text>
            </View>
          </View>

          <Switch
            value={fan}
            trackColor={{ false: "#3B2D50", true: "#A855F7" }}
            thumbColor={fan ? "#F0ABFC" : "#D1D5DB"}
            onValueChange={(value) => {
              setFan(value);
              updateDeviceStatus("kitchenFan", value);
              logActivity("kitchenFan", "Kitchen Fan", value);
            }}
          />
        </View>

        {/* DOOR */}

        <View
          style={[
            styles.deviceCard,
            {
              backgroundColor: colors.card,
            },
          ]}
        >
          <View style={styles.left}>
            <Ionicons name="lock-closed-outline" size={28} color="#FB923C" />

            <View style={{ marginLeft: 15 }}>
              <Text
                style={[
                  styles.deviceTitle,
                  {
                    color: colors.text,
                  },
                ]}
              >
                Main Door
              </Text>

              <Text
                style={[
                  styles.deviceSubtitle,
                  {
                    color: colors.secondaryText,
                  },
                ]}
              >
                Door Lock
                <Text
                  style={[
                    styles.deviceStatus,
                    {
                      color: door ? "#22C55E" : "#94A3B8",
                    },
                  ]}
                >
                  {door ? "● LOCKED" : "● UNLOCKED"}
                </Text>
              </Text>
            </View>
          </View>

          <Switch
            value={door}
            trackColor={{ false: "#3B2D50", true: "#A855F7" }}
            thumbColor={door ? "#F0ABFC" : "#D1D5DB"}
            onValueChange={(value) => {
              setDoor(value);
              updateDeviceStatus("mainDoor", value);
              logActivity("mainDoor", "Main Door", value);
            }}
          />
        </View>

        {/* =================================================
            ENVIRONMENT
        ================================================= */}

        <Text
          style={[
            styles.section,
            {
              color: colors.text,
            },
          ]}
        >
          Environment
        </Text>

        <View style={styles.weatherRow}>
          {/* TEMPERATURE */}

          <View
            style={[
              styles.weatherCard,
              {
                backgroundColor: colors.card,
              },
            ]}
          >
            <Ionicons name="thermometer-outline" size={34} color="#F97316" />

            <Text
              style={[
                styles.weatherValue,
                {
                  color: colors.text,
                },
              ]}
            >
              {temperature === "Not Set" ? "Not Set" : `${temperature}°C`}
            </Text>

            <Text
              style={[
                styles.weatherLabel,
                {
                  color: colors.secondaryText,
                },
              ]}
            >
              Temperature
            </Text>
          </View>

          {/* HUMIDITY */}

          <View
            style={[
              styles.weatherCard,
              {
                backgroundColor: colors.card,
              },
            ]}
          >
            <Ionicons name="water-outline" size={34} color="#38BDF8" />

            <Text
              style={[
                styles.weatherValue,
                {
                  color: colors.text,
                },
              ]}
            >
              {humidity === "Not Set" ? "Not Set" : `${humidity}%`}
            </Text>

            <Text
              style={[
                styles.weatherLabel,
                {
                  color: colors.secondaryText,
                },
              ]}
            >
              Humidity
            </Text>
          </View>
        </View>

        {/* =================================================
            SECURITY
        ================================================= */}

        <Text
          style={[
            styles.section,
            {
              color: colors.text,
            },
          ]}
        >
          Security
        </Text>

        <TouchableOpacity
          style={[
            styles.cameraCard,
            {
              backgroundColor: colors.card,
            },
          ]}
          onPress={() => router.push("/camera")}
          activeOpacity={0.85}
        >
          <View style={styles.cameraHeader}>
            <Text
              style={[
                styles.cameraTitle,
                {
                  color: colors.text,
                },
              ]}
            >
              Front Door Camera
            </Text>

            <View style={styles.liveBadge}>
              <Text style={styles.liveText}>LIVE</Text>
            </View>
          </View>

          <View
            style={[
              styles.preview,
              {
                backgroundColor: colors.background,
                borderColor: colors.border,
              },
            ]}
          >
            <Ionicons name="videocam-outline" size={70} color="#64748B" />

            <Text
              style={{
                color: colors.secondaryText,
                marginTop: 12,
              }}
            >
              Tap to open Live Camera
            </Text>
          </View>
        </TouchableOpacity>

        {/* =================================================
            AI ASSISTANT
        ================================================= */}

        <Text
          style={[
            styles.section,
            {
              color: colors.text,
            },
          ]}
        >
          AI Assistant
        </Text>

        <TouchableOpacity
          style={[
            styles.aiCard,
            {
              backgroundColor: colors.card,
            },
          ]}
          onPress={() => router.push("/ai-chat")}
          activeOpacity={0.9}
        >
          <Ionicons name="sparkles" size={36} color="#F0ABFC" />

          <Text
            style={[
              styles.aiTitle,
              {
                color: colors.text,
              },
            ]}
          >
            Smart Home AI 🤖
          </Text>

          <Text
            style={[
              styles.aiText,
              {
                color: colors.secondaryText,
              },
            ]}
          >
            {`Hi ${profileName} 👋\n\nYour personal smart home assistant is ready.\n\nAsk about your devices, home controls, or energy usage.`}
          </Text>

          <View
            style={{
              marginTop: 18,
              backgroundColor: "#7C3AED",
              paddingHorizontal: 24,
              paddingVertical: 13,
              borderRadius: 16,
              borderWidth: 1,
              borderColor: "#D946EF",
            }}
          >
            <Text
              style={{
                color: "#fff",
                fontWeight: "bold",
              }}
            >
              Open AI Assistant →
            </Text>
          </View>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

// =========================================================
// STYLES
// =========================================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B0718",
  },

  header: {
    marginTop: 25,
    marginHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  greeting: {
    fontSize: 15,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginTop: 5,
  },

  headerIcons: {
    flexDirection: "row",
  },

  iconButton: {
    width: 45,
    height: 45,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
  },

  badge: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 10,
    height: 10,
    borderRadius: 10,
    backgroundColor: "#EF4444",
  },

  energyCard: {
    margin: 20,
    padding: 24,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: "rgba(240, 171, 252, 0.55)",
    shadowColor: "#D946EF",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 14,
    elevation: 7,
  },

  energyTitle: {
    color: "#fff",
    fontSize: 18,
  },

  energyValue: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "bold",
    marginTop: 10,
  },

  energySub: {
    marginTop: 8,
    color: "#DBEAFE",
  },

  section: {
    fontSize: 22,
    fontWeight: "bold",
    marginHorizontal: 20,
    marginBottom: 15,
  },

  deviceCard: {
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 22,
    marginBottom: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "rgba(15, 12, 35, 0.82)",
    borderWidth: 1,
    borderColor: "rgba(217, 70, 239, 0.45)",
    shadowColor: "#D946EF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.16,
    shadowRadius: 10,
    elevation: 5,
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
  },

  deviceTitle: {
    fontSize: 18,
    fontWeight: "700",
  },

  deviceSubtitle: {
    marginTop: 4,
  },
  deviceStatus: {
    marginTop: 5,
    fontSize: 12,
    fontWeight: "700",
  },

  weatherRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 20,
  },

  weatherCard: {
    width: "48%",
    minHeight: 180,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 24,
    paddingHorizontal: 14,
    backgroundColor: "rgba(15, 12, 35, 0.82)",
    borderWidth: 1,
    borderColor: "rgba(192, 38, 211, 0.45)",
    shadowColor: "#A855F7",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 10,
    elevation: 5,
  },

  weatherValue: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 10,
  },

  weatherLabel: {
    marginTop: 5,
  },

  cameraCard: {
    marginHorizontal: 20,
    marginTop: 18,
    marginBottom: 28,
    borderRadius: 24,
    padding: 22,
    backgroundColor: "rgba(15, 12, 35, 0.82)",
    borderWidth: 1,
    borderColor: "rgba(217, 70, 239, 0.45)",
    shadowColor: "#A855F7",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 5,
  },
  cameraHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },

  cameraTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },

  liveBadge: {
    backgroundColor: "#DC2626",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 15,
  },

  liveText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
  },

  preview: {
    height: 180,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
  },

  aiCard: {
    marginHorizontal: 20,
    marginTop: 18,
    marginBottom: 28,
    paddingVertical: 28,
    paddingHorizontal: 22,
    borderRadius: 26,
    alignItems: "center",
    backgroundColor: "rgba(15, 12, 35, 0.82)",
    borderWidth: 1,
    borderColor: "rgba(217, 70, 239, 0.5)",
    shadowColor: "#D946EF",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.22,
    shadowRadius: 12,
    elevation: 6,
  },
  aiTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginTop: 12,
  },

  aiText: {
    marginTop: 10,
    textAlign: "center",
    lineHeight: 22,
  },

  subtitle: {
    marginTop: 4,
    fontSize: 14,
  },
});
