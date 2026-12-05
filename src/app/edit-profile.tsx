import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { updateProfile } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useState } from "react";

import {
    Alert,
    Image,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { auth, db } from "../firebaseConfig";
import { useTheme } from "../theme/ThemeContext";

export default function EditProfileScreen() {
  const { colors } = useTheme();

  const user = auth.currentUser;

  const [name, setName] = useState(user?.displayName || "Naina Khade");

  const [profileImage, setProfileImage] = useState(
    user?.photoURL || "https://i.pravatar.cc/300",
  );

  const [loading, setLoading] = useState(false);

  const changePhoto = async () => {
    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert("Permission Required", "Please allow gallery permission.");
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (result.canceled) {
        return;
      }

      setProfileImage(result.assets[0].uri);
    } catch (error) {
      console.log("Image picker error:", error);

      Alert.alert("Error", "Could not select image.");
    }
  };

  const saveProfile = async () => {
    if (!name.trim()) {
      Alert.alert("Name Required", "Please enter your name.");
      return;
    }

    if (!user) {
      Alert.alert("Error", "Please login again.");
      return;
    }

    try {
      setLoading(true);

      // Save name in Firebase Authentication
      await updateProfile(user, {
        displayName: name.trim(),
      });

      // Save name and profile image in Firestore
      await setDoc(
        doc(db, "users", user.uid),
        {
          name: name.trim(),
          profileImage: profileImage,
        },
        {
          merge: true,
        },
      );

      Alert.alert("Success 🎉", "Profile updated successfully.", [
        {
          text: "OK",
          onPress: () => router.back(),
        },
      ]);
    } catch (error) {
      console.log("Profile update error:", error);

      Alert.alert("Error", "Could not update profile.");
    } finally {
      setLoading(false);
    }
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
      {/* Header */}

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={28} color={colors.text} />
        </TouchableOpacity>

        <Text
          style={[
            styles.heading,
            {
              color: colors.text,
            },
          ]}
        >
          Edit Profile
        </Text>

        <View style={{ width: 28 }} />
      </View>

      {/* Content */}

      <View
        style={[
          styles.content,
          {
            backgroundColor: colors.card,
          },
        ]}
      >
        {/* Profile Photo */}

        <View style={styles.imageSection}>
          <Image
            source={{
              uri: profileImage,
            }}
            style={styles.profileImage}
          />

          <TouchableOpacity style={styles.cameraButton} onPress={changePhoto}>
            <Ionicons name="camera" size={22} color="#fff" />
          </TouchableOpacity>
        </View>

        <Text
          style={[
            styles.photoText,
            {
              color: colors.secondaryText,
            },
          ]}
        >
          Tap camera icon to change photo
        </Text>

        {/* Name */}

        <Text
          style={[
            styles.label,
            {
              color: colors.text,
            },
          ]}
        >
          Full Name
        </Text>

        <View
          style={[
            styles.inputBox,
            {
              borderColor: colors.border,
              backgroundColor: colors.background,
            },
          ]}
        >
          <Ionicons name="person-outline" size={22} color="#60A5FA" />

          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Enter your name"
            placeholderTextColor={colors.secondaryText}
            style={[
              styles.input,
              {
                color: colors.text,
              },
            ]}
          />
        </View>

        {/* Email */}

        <Text
          style={[
            styles.label,
            {
              color: colors.text,
            },
          ]}
        >
          Email Address
        </Text>

        <View
          style={[
            styles.inputBox,
            {
              borderColor: colors.border,
              backgroundColor: colors.background,
            },
          ]}
        >
          <Ionicons name="mail-outline" size={22} color="#60A5FA" />

          <Text
            style={[
              styles.emailText,
              {
                color: colors.secondaryText,
              },
            ]}
          >
            {user?.email || "No email"}
          </Text>
        </View>

        {/* Save Button */}

        <TouchableOpacity
          style={[styles.saveButton, loading && { opacity: 0.6 }]}
          onPress={saveProfile}
          disabled={loading}
        >
          <Ionicons name="save-outline" size={22} color="#fff" />

          <Text style={styles.saveText}>
            {loading ? "Saving..." : "Save Changes"}
          </Text>
        </TouchableOpacity>
      </View>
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

  content: {
    margin: 20,
    marginTop: 10,
    borderRadius: 25,
    padding: 22,
  },

  imageSection: {
    alignSelf: "center",
    marginTop: 10,
  },

  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },

  cameraButton: {
    position: "absolute",
    right: 0,
    bottom: 0,
    backgroundColor: "#2563EB",
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#fff",
  },

  photoText: {
    textAlign: "center",
    marginTop: 12,
    marginBottom: 28,
    fontSize: 14,
  },

  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
    marginTop: 12,
  },

  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    minHeight: 55,
  },

  input: {
    flex: 1,
    fontSize: 16,
    marginLeft: 12,
  },

  emailText: {
    fontSize: 16,
    marginLeft: 12,
  },

  saveButton: {
    backgroundColor: "#2563EB",
    marginTop: 30,
    paddingVertical: 16,
    borderRadius: 15,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  saveText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "bold",
    marginLeft: 10,
  },
});
