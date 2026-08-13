import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function Dashboard() {
  const [light, setLight] = useState(true);
  const [fan, setFan] = useState(false);
  const [ac, setAc] = useState(true);
  const [door, setDoor] = useState(true);

  const greeting = useMemo(() => {
    const hour = new Date().getHours();

    if (hour < 12) return "Good Morning ☀️";
    if (hour < 17) return "Good Afternoon 🌤️";
    return "Good Evening 🌙";
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
<View style={styles.header}>

<View>

<Text style={styles.greeting}>
{greeting}
</Text>

<Text style={styles.title}>
Naina Khade
</Text>

<Text style={styles.subtitle}>
Control your smart home effortlessly
</Text>

</View>

<View style={styles.headerIcons}>

<TouchableOpacity
style={styles.iconButton}
onPress={() => router.push("/notifications" as any)}
>

<Ionicons
name="notifications-outline"
size={23}
color="#fff"
/>

<View style={styles.badge}/>
</TouchableOpacity>
<TouchableOpacity
  style={styles.iconButton}
  onPress={() => router.push("/settings")}
>
  <Ionicons
    name="settings-outline"
    size={23}
    color="#fff"
  />
</TouchableOpacity>

</View>

</View>
<LinearGradient
colors={["#2563EB","#4F46E5"]}
start={{x:0,y:0}}
end={{x:1,y:1}}
style={styles.energyCard}
>

<View
style={{
flexDirection:"row",
justifyContent:"space-between",
alignItems:"center",
}}
>

<View>

<Text style={styles.energyTitle}>
Today's Energy
</Text>

<Text style={styles.energyValue}>
2.4 kWh
</Text>

<Text style={styles.energySub}>
12% lower than yesterday
</Text>

</View>

<Ionicons
name="flash"
size={55}
color="#fff"
/>

</View>

</LinearGradient>
<Text style={styles.section}>
Smart Devices
</Text>
<View style={styles.deviceCard}>
  <View style={styles.left}>
    <Ionicons name="bulb-outline" size={28} color="#FACC15" />
    <View style={{ marginLeft: 15 }}>
      <Text style={styles.deviceTitle}>Living Room</Text>
      <Text style={styles.deviceSubtitle}>Smart Lights</Text>
    </View>
  </View>

  <Switch value={light} onValueChange={setLight} />
</View>

<View style={styles.deviceCard}>
  <View style={styles.left}>
    <Ionicons name="snow-outline" size={28} color="#67E8F9" />
    <View style={{ marginLeft: 15 }}>
      <Text style={styles.deviceTitle}>Bedroom</Text>
      <Text style={styles.deviceSubtitle}>Air Conditioner</Text>
    </View>
  </View>

  <Switch value={ac} onValueChange={setAc} />
</View>

<View style={styles.deviceCard}>
  <View style={styles.left}>
    <Ionicons name="leaf-outline" size={28} color="#22C55E" />
    <View style={{ marginLeft: 15 }}>
      <Text style={styles.deviceTitle}>Kitchen</Text>
      <Text style={styles.deviceSubtitle}>Smart Fan</Text>
    </View>
  </View>

  <Switch value={fan} onValueChange={setFan} />
</View>

<View style={styles.deviceCard}>
  <View style={styles.left}>
    <Ionicons name="lock-closed-outline" size={28} color="#FB923C" />
    <View style={{ marginLeft: 15 }}>
      <Text style={styles.deviceTitle}>Main Door</Text>
      <Text style={styles.deviceSubtitle}>Door Lock</Text>
    </View>
  </View>

  <Switch value={door} onValueChange={setDoor} />
</View>
<Text style={styles.section}>Environment</Text>

<View style={styles.weatherRow}>

<View style={styles.weatherCard}>
<Ionicons name="thermometer-outline" size={34} color="#F97316"/>

<Text style={styles.weatherValue}>27°C</Text>

<Text style={styles.weatherLabel}>Temperature</Text>

</View>

<View style={styles.weatherCard}>
<Ionicons name="water-outline" size={34} color="#38BDF8"/>

<Text style={styles.weatherValue}>65%</Text>

<Text style={styles.weatherLabel}>Humidity</Text>

</View>

</View>
<Text style={styles.section}>Security</Text>

<View style={styles.cameraCard}>

<View style={styles.cameraHeader}>

<Text style={styles.cameraTitle}>
Front Door Camera
</Text>

<View style={styles.liveBadge}>
<Text style={styles.liveText}>LIVE</Text>
</View>

</View>

<View style={styles.preview}>

<Ionicons
name="videocam-outline"
size={70}
color="#64748B"
/>

<Text
style={{
color:"#94A3B8",
marginTop:12,
}}
>

Camera Preview

</Text>

</View>

</View>
<Text style={styles.section}>
  AI Assistant
</Text>

<TouchableOpacity
  style={styles.aiCard}
  onPress={() => router.push("/ai-chat")}
  activeOpacity={0.9}
>

  <Ionicons
    name="sparkles"
    size={36}
    color="#60A5FA"
  />

  <Text style={styles.aiTitle}>
    Smart Home AI 🤖
  </Text>

  <Text style={styles.aiText}>
    Hi Naina 👋

    {"\n\n"}Tap here to chat with your AI Assistant.

    {"\n"}Ask about your home, devices,
    weather or energy usage.
  </Text>

  <View
    style={{
      marginTop: 15,
      backgroundColor: "#2563EB",
      paddingHorizontal: 18,
      paddingVertical: 10,
      borderRadius: 25,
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

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#0F172A",
  },

  header: {
    marginTop: 25,
    marginHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  greeting: {
    color: "#94A3B8",
    fontSize: 15,
  },

  title: {
    color: "#fff",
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
    backgroundColor: "#1E293B",
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
  },

  icon: {
    fontSize: 22,
  },

  energyCard: {
    backgroundColor: "#2563EB",
    margin: 20,
    padding: 22,
    borderRadius: 20,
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

  section: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
    marginHorizontal: 20,
    marginBottom: 15,
  },

  card: {
    backgroundColor: "#1E293B",
    marginHorizontal: 20,
    marginBottom: 15,
    borderRadius: 18,
    padding: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  device: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },

  weather: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 20,
  },

  smallCard: {
    width: "48%",
    backgroundColor: "#1E293B",
    borderRadius: 18,
    alignItems: "center",
    padding: 20,
  },

  weatherIcon: {
    fontSize: 35,
  },

  weatherText: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
    marginTop: 10,
  },

  weatherLabel: {
    color: "#94A3B8",
    marginTop: 5,
  },

  cameraCard: {
    backgroundColor: "#1E293B",
    margin: 20,
    borderRadius: 18,
    padding: 20,
    marginBottom: 40,
  },

  cameraTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
  },

  preview: {
    height: 180,
    borderRadius: 15,
    backgroundColor: "#0F172A",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#334155",
  },
    left: {
    flexDirection: "row",
    alignItems: "center",
  },

  subtitle: {
    color: "#94A3B8",
    marginTop: 4,
    fontSize: 14,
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

  logoutButton: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: "#DC2626",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
  },

  energySub: {
    marginTop: 8,
    color: "#DBEAFE",
  },

  deviceCard: {
    backgroundColor: "#1E293B",
    marginHorizontal: 20,
    padding: 18,
    borderRadius: 20,
    marginBottom: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  deviceTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },

  deviceSubtitle: {
    color: "#94A3B8",
    marginTop: 4,
  },

  weatherRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 20,
  },

  weatherCard: {
    width: "48%",
    backgroundColor: "#1E293B",
    borderRadius: 20,
    alignItems: "center",
    padding: 22,
  },

  weatherValue: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 10,
  },

  cameraHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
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

  aiCard: {
    margin: 20,
    padding: 22,
    borderRadius: 20,
    backgroundColor: "#1E293B",
    alignItems: "center",
  },

  aiTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
    marginTop: 12,
  },

  aiText: {
    color: "#94A3B8",
    marginTop: 10,
    textAlign: "center",
    lineHeight: 22,
  },

});
