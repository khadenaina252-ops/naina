import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { signOut } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { useEffect, useState } from "react";

import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { auth, db } from "../firebaseConfig";
import { useTheme } from "../theme/ThemeContext";

export default function SettingsScreen() {
  // Notifications
  const [notifications, setNotifications] = useState(true);

  // Profile Image
  const [profileImage, setProfileImage] = useState("https://i.pravatar.cc/300");
  const [profileName, setProfileName] = useState("User");
  // Theme
  const { theme, colors, setTheme } = useTheme();
  const [showThemeOptions, setShowThemeOptions] = useState(false);

  // Load saved profile photo from Firestore
  useEffect(() => {
    const loadProfileData = async () => {
      const user = auth.currentUser;

      if (!user) return;

      try {
        const userDoc = await getDoc(doc(db, "users", user.uid));

        if (userDoc.exists()) {
          const data = userDoc.data();

          if (data.name) {
            setProfileName(data.name);
          }

          if (data.profileImage) {
            setProfileImage(data.profileImage);
          }
        }
      } catch (error) {
        console.log("Profile data loading error:", error);
      }
    };

    loadProfileData();
  }, []);

  // Notifications Function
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

  // Change Profile Photo
  const changeProfilePhoto = async () => {
    try {
      // Gallery permission
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          "Permission Required",
          "Please allow gallery permission to change your profile photo.",
        );
        return;
      }

      // Open Gallery
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      // User cancelled
      if (result.canceled) {
        return;
      }

      const selectedImage = result.assets[0].uri;

      // Immediately update UI
      setProfileImage(selectedImage);

      const user = auth.currentUser;

      if (!user) {
        Alert.alert("Error", "Please login again.");
        return;
      }

      // Save selected image URI
      await setDoc(
        doc(db, "users", user.uid),
        {
          profileImage: selectedImage,
        },
        {
          merge: true,
        },
      );

      Alert.alert("Success 🎉", "Profile photo updated successfully.");
    } catch (error) {
      console.log("Profile photo error:", error);

      Alert.alert("Error", "Could not update profile photo.");
    }
  };

  // Logout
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
    <SafeAreaView
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
        },
      ]}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Heading */}

        <Text
          style={[
            styles.heading,
            {
              color: colors.text,
            },
          ]}
        >
          Settings
        </Text>

        {/* Profile Card */}

        <View
          style={[
            styles.profileCard,
            {
              backgroundColor: colors.card,
            },
          ]}
        >
          <Image
            source={{
              uri: profileImage,
            }}
            style={styles.profileImage}
          />

          <Text
            style={[
              styles.name,
              {
                color: colors.text,
              },
            ]}
          >
            {profileName}
          </Text>

          <Text
            style={[
              styles.email,
              {
                color: colors.secondaryText,
              },
            ]}
          >
            {auth.currentUser?.email || "user@example.com"}
          </Text>

          <TouchableOpacity
            style={styles.editButton}
            onPress={() => router.push("/edit-profile")}
          >
            <Text style={styles.editText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Settings Card */}

        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.card,
            },
          ]}
        >
          {/* Theme */}

          <TouchableOpacity
            style={[
              styles.row,
              {
                borderBottomColor: colors.border,
              },
            ]}
            onPress={() => setShowThemeOptions(!showThemeOptions)}
          >
            <View style={styles.left}>
              <Ionicons
                name="color-palette-outline"
                size={24}
                color="#60A5FA"
              />

              <Text
                style={[
                  styles.text,
                  {
                    color: colors.text,
                  },
                ]}
              >
                Theme
              </Text>
            </View>

            <View style={styles.themeValue}>
              <Text
                style={[
                  styles.themeValueText,
                  {
                    color: colors.secondaryText,
                  },
                ]}
              >
                {theme === "light"
                  ? "Light"
                  : theme === "dark"
                    ? "Dark"
                    : "Default"}
              </Text>

              <Ionicons
                name={showThemeOptions ? "chevron-up" : "chevron-down"}
                size={20}
                color={colors.secondaryText}
              />
            </View>
          </TouchableOpacity>

          {/* Theme Options */}

          {showThemeOptions && (
            <View
              style={[
                styles.themeOptions,
                {
                  backgroundColor: colors.background,
                },
              ]}
            >
              {/* Light */}

              <TouchableOpacity
                style={[
                  styles.themeOption,
                  {
                    borderBottomColor: colors.border,
                  },
                ]}
                onPress={async () => {
                  await setTheme("light");
                  setShowThemeOptions(false);
                }}
              >
                <Ionicons name="sunny-outline" size={22} color="#FACC15" />

                <Text
                  style={[
                    styles.themeOptionText,
                    {
                      color: colors.text,
                    },
                  ]}
                >
                  Light
                </Text>

                {theme === "light" && (
                  <Ionicons name="checkmark-circle" size={22} color="#22C55E" />
                )}
              </TouchableOpacity>

              {/* Dark */}

              <TouchableOpacity
                style={[
                  styles.themeOption,
                  {
                    borderBottomColor: colors.border,
                  },
                ]}
                onPress={async () => {
                  await setTheme("dark");
                  setShowThemeOptions(false);
                }}
              >
                <Ionicons name="moon-outline" size={22} color="#60A5FA" />

                <Text
                  style={[
                    styles.themeOptionText,
                    {
                      color: colors.text,
                    },
                  ]}
                >
                  Dark
                </Text>

                {theme === "dark" && (
                  <Ionicons name="checkmark-circle" size={22} color="#22C55E" />
                )}
              </TouchableOpacity>

              {/* Default */}

              <TouchableOpacity
                style={styles.themeOption}
                onPress={async () => {
                  await setTheme("default");
                  setShowThemeOptions(false);
                }}
              >
                <Ionicons name="settings-outline" size={22} color="#A78BFA" />

                <Text
                  style={[
                    styles.themeOptionText,
                    {
                      color: colors.text,
                    },
                  ]}
                >
                  Default
                </Text>

                {theme === "default" && (
                  <Ionicons name="checkmark-circle" size={22} color="#22C55E" />
                )}
              </TouchableOpacity>
            </View>
          )}

          {/* Smart Scenes */}

          <TouchableOpacity
            style={[
              styles.row,
              {
                borderBottomColor: colors.border,
              },
            ]}
            onPress={() => router.push("/scenes")}
          >
            <View style={styles.left}>
              <Ionicons name="flash-outline" size={24} color="#A78BFA" />

              <Text
                style={[
                  styles.text,
                  {
                    color: colors.text,
                  },
                ]}
              >
                Smart Scenes
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={22}
              color={colors.secondaryText}
            />
          </TouchableOpacity>

          {/* Activity History */}

          <TouchableOpacity
            style={[
              styles.row,
              {
                borderBottomColor: colors.border,
              },
            ]}
            onPress={() => router.push("/activity-history")}
          >
            <View style={styles.left}>
              <Ionicons name="time-outline" size={24} color="#60A5FA" />

              <Text
                style={[
                  styles.text,
                  {
                    color: colors.text,
                  },
                ]}
              >
                Activity History
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={22}
              color={colors.secondaryText}
            />
          </TouchableOpacity>

          {/* Privacy & Security */}

          <TouchableOpacity
            style={[
              styles.row,
              {
                borderBottomColor: colors.border,
              },
            ]}
            onPress={() => router.push("/privacy-security")}
          >
            <View style={styles.left}>
              <Ionicons
                name="shield-checkmark-outline"
                size={24}
                color="#60A5FA"
              />

              <Text
                style={[
                  styles.text,
                  {
                    color: colors.text,
                  },
                ]}
              >
                Privacy & Security
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={22}
              color={colors.secondaryText}
            />
          </TouchableOpacity>

          {/* About App */}

          <TouchableOpacity
            style={styles.row}
            onPress={() => router.push("/about")}
          >
            <View style={styles.left}>
              <Ionicons
                name="information-circle-outline"
                size={24}
                color="#60A5FA"
              />

              <Text
                style={[
                  styles.text,
                  {
                    color: colors.text,
                  },
                ]}
              >
                About App
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={22}
              color={colors.secondaryText}
            />
          </TouchableOpacity>
        </View>

        {/* Logout */}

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
  },

  heading: {
    fontSize: 30,
    fontWeight: "bold",
    margin: 20,
  },

  profileCard: {
    marginHorizontal: 20,
    marginTop: 8,
    marginBottom: 20,
    borderRadius: 26,
    paddingVertical: 28,
    paddingHorizontal: 22,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#2D3B52",
  },

  profileImage: {
    width: 110,
    height: 110,
    borderRadius: 55,
    marginBottom: 15,
    borderWidth: 3,
    borderColor: "#60A5FA",
  },
  name: {
    fontSize: 25,
    fontWeight: "700",
    textAlign: "center",
    marginTop: 4,
    marginBottom: 2,
  },
  email: {
    fontSize: 14,
    marginTop: 6,
    marginBottom: 18,
    textAlign: "center",
    opacity: 0.75,
  },

  editButton: {
    backgroundColor: "#2563EB",
    paddingHorizontal: 32,
    paddingVertical: 13,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#60A5FA",
    marginTop: 4,
  },

  editText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 15,
  },
  card: {
    marginHorizontal: 20,
    marginTop: 4,
    marginBottom: 22,
    borderRadius: 24,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "#2D3B52",
    overflow: "hidden",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 19,
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#334155",
  },

  left: {
    flexDirection: "row",
    alignItems: "center",
  },

  text: {
    marginLeft: 15,
    fontSize: 16,
    fontWeight: "500",
  },

  themeValue: {
    flexDirection: "row",
    alignItems: "center",
  },

  themeValueText: {
    fontSize: 15,
    fontWeight: "600",
    marginRight: 8,
  },
  themeOptions: {
    marginHorizontal: 15,
    marginTop: 6,
    marginBottom: 12,
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#334155",
  },

  themeOption: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 17,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#334155",
  },

  themeOptionText: {
    flex: 1,
    fontSize: 16,
    fontWeight: "500",
    marginLeft: 14,
  },

  logoutButton: {
    marginHorizontal: 20,
    marginTop: 4,
    marginBottom: 40,
    backgroundColor: "#991B1B",
    borderRadius: 18,
    paddingVertical: 17,
    paddingHorizontal: 22,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#EF4444",
  },

  logoutText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 16,
    marginLeft: 10,
  },
});
