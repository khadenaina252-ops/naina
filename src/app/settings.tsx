import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { signOut } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { auth, db } from "../firebaseConfig";

export default function SettingsScreen() {
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const handleNotifications = async (value: boolean) => {
    setNotifications(value);

    const user = auth.currentUser;

    if (!user) {
      Alert.alert("Error", "Please login again.");
      return;
    }

    try {
      await setDoc(
        doc(db, "users", user.uid),
        {
          notifications: value,
        },
        {
          merge: true,
        },
      );

      if (value) {
        Alert.alert(
          "Notifications ON 🔔",
          "You will receive smart home notifications.",
        );
      } else {
        Alert.alert(
          "Notifications OFF 🔕",
          "Notification popups are now disabled.",
        );
      }
    } catch (error) {
      console.log("Notification error:", error);

      Alert.alert("Error", "Could not save notification setting.");
    }
  };

  const logout = async () => {
    Alert.alert("Logout", "Do you want to logout?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          await signOut(auth);
          router.replace("/login");
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>Settings</Text>

        {/* Profile */}

        <View style={styles.profileCard}>
          <Image
            source={{
              uri: "https://i.pravatar.cc/300",
            }}
            style={styles.profileImage}
          />

          <Text style={styles.name}>Naina Khade</Text>

          <Text style={styles.email}>user@example.com</Text>

          <TouchableOpacity style={styles.editButton}>
            <Text style={styles.editText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Settings */}

        <View style={styles.card}>
          <View style={styles.row}>
            <View style={styles.left}>
              <Ionicons
                name="notifications-outline"
                size={24}
                color="#60A5FA"
              />
              <Text style={styles.text}>Notifications</Text>
            </View>

            <Switch value={notifications} onValueChange={handleNotifications} />
          </View>

          <View style={styles.row}>
            <View style={styles.left}>
              <Ionicons name="moon-outline" size={24} color="#60A5FA" />
              <Text style={styles.text}>Dark Mode</Text>
            </View>

            <Switch value={darkMode} onValueChange={setDarkMode} />
          </View>

          <TouchableOpacity style={styles.row}>
            <View style={styles.left}>
              <Ionicons name="camera-outline" size={24} color="#60A5FA" />

              <Text style={styles.text}>Change Profile Photo</Text>
            </View>

            <Ionicons name="chevron-forward" size={22} color="#94A3B8" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.row}>
            <View style={styles.left}>
              <Ionicons
                name="shield-checkmark-outline"
                size={24}
                color="#60A5FA"
              />

              <Text style={styles.text}>Privacy & Security</Text>
            </View>

            <Ionicons name="chevron-forward" size={22} color="#94A3B8" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.row}>
            <View style={styles.left}>
              <Ionicons
                name="information-circle-outline"
                size={24}
                color="#60A5FA"
              />

              <Text style={styles.text}>About App</Text>
            </View>

            <Ionicons name="chevron-forward" size={22} color="#94A3B8" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={logout}>
          <Ionicons name="log-out-outline" size={24} color="#fff" />

          <Text style={styles.logoutText}>Logout</Text>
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

  heading: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "bold",
    margin: 20,
  },

  profileCard: {
    backgroundColor: "#1E293B",
    marginHorizontal: 20,
    borderRadius: 22,
    padding: 25,
    alignItems: "center",
  },

  profileImage: {
    width: 110,
    height: 110,
    borderRadius: 55,
    marginBottom: 15,
  },

  name: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },

  email: {
    color: "#94A3B8",
    marginTop: 5,
    marginBottom: 15,
  },

  editButton: {
    backgroundColor: "#2563EB",
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 30,
  },

  editText: {
    color: "#fff",
    fontWeight: "bold",
  },

  card: {
    backgroundColor: "#1E293B",
    margin: 20,
    borderRadius: 22,
    paddingVertical: 10,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#334155",
  },

  left: {
    flexDirection: "row",
    alignItems: "center",
  },

  text: {
    color: "#fff",
    marginLeft: 15,
    fontSize: 17,
  },

  logoutButton: {
    marginHorizontal: 20,
    backgroundColor: "#DC2626",
    borderRadius: 18,
    padding: 18,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    marginBottom: 40,
  },

  logoutText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
    marginLeft: 10,
  },
});
